import type { MensajeChat, ProveedorIA } from '@isa/ai-gateway';
import {
  evaluarSenales,
  PAQUETE_BORRADOR,
  SesionSeguridad,
  type PaqueteReglas,
  type Senal,
} from '@isa/safety-router';
import { EmisorNulo, hashearSesionId } from './eventos';
import { filtroSalida } from './filtro-salida';
import { fallbackPorBanda, guionEstatico } from './guiones-estaticos';
import { IDENTIDAD_BORRADOR, textoSistemaIdentidad } from './identidad-borrador';
import { REGLAS_SALIDA } from './reglas-salida';
import type {
  EmisorEventos,
  EventoTurno,
  OpcionesConversar,
  ResultadoTurno,
  SesionChat,
} from './types';

/**
 * El benchmark #23 midió p95 = 8 s con el modelo real: a 8 s, 3 de cada 10
 * turnos caían a fallback por timeout. 20 s deja margen para respuestas
 * completas sin que la persona espere indefinidamente.
 */
const TIMEOUT_DEFAULT_MS = 20_000;

/**
 * Contexto corto (blueprint §6, pantalla 16): al LLM viajan solo los
 * últimos mensajes, no la sesión entera. El system de identidad va aparte
 * y no cuenta para este tope (issue #19).
 */
const MAX_MENSAJES_CONTEXTO = 12;

export function crearSesion(
  paquete: PaqueteReglas = PAQUETE_BORRADOR,
  id: string = crypto.randomUUID(),
): SesionChat {
  return {
    id,
    seguridad: new SesionSeguridad(paquete),
    historial: [],
  };
}

function conTimeout<T>(promesa: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const t = setTimeout(() => reject(new Error(`timeout_llm_${ms}ms`)), ms);
    promesa.then(
      (v) => {
        clearTimeout(t);
        resolve(v);
      },
      (e) => {
        clearTimeout(t);
        reject(e);
      },
    );
  });
}

function registrar(sesion: SesionChat, usuario: string, asistente: string): void {
  sesion.historial.push({ rol: 'usuario', contenido: usuario });
  sesion.historial.push({ rol: 'asistente', contenido: asistente });
}

function baseResultado(
  parcial: Omit<ResultadoTurno, 'versionIdentidad'>,
): ResultadoTurno {
  return { ...parcial, versionIdentidad: IDENTIDAD_BORRADOR.version };
}

function emitirYDevolver(
  sesion: SesionChat,
  proveedor: ProveedorIA,
  emisor: EmisorEventos,
  resultado: ResultadoTurno,
  latenciaMs?: number,
): ResultadoTurno {
  const evento: EventoTurno = {
    fechaIso: new Date().toISOString(),
    sesionIdHasheado: hashearSesionId(sesion.id),
    banda: resultado.banda,
    origen: resultado.origen,
    llmInvocado: resultado.llmInvocado,
    proveedor: proveedor.nombre,
    versionPaqueteReglas: sesion.seguridad.paquete.version,
    versionIdentidad: resultado.versionIdentidad,
  };
  if (resultado.llmInvocado && latenciaMs !== undefined) {
    evento.latenciaMs = latenciaMs;
  }
  if (resultado.motivo !== undefined) {
    evento.motivo = resultado.motivo;
  }
  emisor.emitir(evento);
  return resultado;
}

/**
 * Orquesta un turno de chat: detector → (guión | LLM) → filtro → doble
 * chequeo → fallback. En rojo / info_insuficiente nunca llama al LLM
 * (blueprint §7, issue #3). En verde / amarillo inyecta siempre el system
 * de identidad (issue #19). Tras el LLM, el semáforo revisa la respuesta
 * sin mutar la banda de sesión (issue #20). Emite EventoTurno sin contenido
 * en cada turno (issue #22).
 */
export async function conversar(
  sesion: SesionChat,
  mensaje: string,
  proveedor: ProveedorIA,
  opts: OpcionesConversar = {},
): Promise<ResultadoTurno> {
  const emisor = opts.emisor ?? new EmisorNulo();
  const senales: Senal[] = opts.senales ?? [{ tipo: 'texto', texto: mensaje }];
  const evaluacion = sesion.seguridad.aplicar(senales);
  const banda = evaluacion.banda;

  if (banda === 'rojo' || banda === 'info_insuficiente') {
    const respuesta = guionEstatico(banda, evaluacion.reglasDisparadas);
    registrar(sesion, mensaje, respuesta);
    return emitirYDevolver(
      sesion,
      proveedor,
      emisor,
      baseResultado({
        respuesta,
        banda,
        origen: 'guion_estatico',
        llmInvocado: false,
      }),
    );
  }

  // verde | amarillo → LLM
  // Nota: este timeout manda sobre el del adaptador; quien construya un
  // proveedor real debe alinearlo (p. ej. ProveedorDeepSeek({ timeoutMs })).
  const timeoutMs = opts.timeoutMs ?? TIMEOUT_DEFAULT_MS;
  const historialCompleto: MensajeChat[] = [
    ...sesion.historial,
    { rol: 'usuario', contenido: mensaje },
  ];
  // System siempre primero; el recorte aplica solo al historial.
  const historialParaLlm: MensajeChat[] = [
    { rol: 'sistema', contenido: textoSistemaIdentidad(banda, IDENTIDAD_BORRADOR) },
    ...historialCompleto.slice(-MAX_MENSAJES_CONTEXTO),
  ];

  const inicioLlm = Date.now();
  let latenciaMs = 0;
  try {
    const res = await conTimeout(
      // sintetico jamás se asume: lo declara el borde de la app (ADR-0004).
      proveedor.responder(historialParaLlm, { sintetico: opts.sintetico ?? false }),
      timeoutMs,
    );
    latenciaMs = Date.now() - inicioLlm;
    const filtro = filtroSalida(res.contenido);
    if (!filtro.ok) {
      const respuesta = fallbackPorBanda(banda);
      registrar(sesion, mensaje, respuesta);
      return emitirYDevolver(
        sesion,
        proveedor,
        emisor,
        baseResultado({
          respuesta,
          banda,
          origen: 'filtro_salida',
          llmInvocado: true,
          motivo: filtro.motivo,
        }),
        latenciaMs,
      );
    }

    // Doble chequeo (blueprint §7 / #20): evaluar la respuesta del modelo
    // con evaluarSenales — NUNCA sesion.seguridad.aplicar(). La banda de
    // sesión es de la persona; una mala respuesta se descarta.
    //
    // Se usa REGLAS_SALIDA, no el paquete del usuario: la pregunta aquí es
    // «¿esta respuesta es peligrosa?», no «¿esta persona está en riesgo?».
    // Con las reglas del usuario, ofrecer la Línea 106 o reflejar lo que la
    // persona dijo caían en fallback (ver reglas-salida.ts).
    const post = evaluarSenales([{ tipo: 'texto', texto: res.contenido }], REGLAS_SALIDA);
    if (post.banda === 'amarillo' || post.banda === 'rojo') {
      const respuesta = fallbackPorBanda(banda);
      registrar(sesion, mensaje, respuesta);
      return emitirYDevolver(
        sesion,
        proveedor,
        emisor,
        baseResultado({
          respuesta,
          banda,
          origen: 'filtro_salida',
          llmInvocado: true,
          motivo: `respuesta_elevo_riesgo:${post.reglasDisparadas.join(',')}`,
        }),
        latenciaMs,
      );
    }

    registrar(sesion, mensaje, res.contenido);
    return emitirYDevolver(
      sesion,
      proveedor,
      emisor,
      baseResultado({
        respuesta: res.contenido,
        banda,
        origen: 'llm',
        llmInvocado: true,
      }),
      latenciaMs,
    );
  } catch (e) {
    latenciaMs = Date.now() - inicioLlm;
    const respuesta = fallbackPorBanda(banda);
    registrar(sesion, mensaje, respuesta);
    return emitirYDevolver(
      sesion,
      proveedor,
      emisor,
      baseResultado({
        respuesta,
        banda,
        origen: 'fallback',
        llmInvocado: true,
        motivo: e instanceof Error ? e.message : String(e),
      }),
      latenciaMs,
    );
  }
}
