import type { MensajeChat, ProveedorIA } from '@isa/ai-gateway';
import { PAQUETE_BORRADOR, SesionSeguridad, type PaqueteReglas, type Senal } from '@isa/safety-router';
import { filtroSalida } from './filtro-salida';
import { fallbackPorBanda, guionEstatico } from './guiones-estaticos';
import { IDENTIDAD_BORRADOR, textoSistemaIdentidad } from './identidad-borrador';
import type { OpcionesConversar, ResultadoTurno, SesionChat } from './types';

const TIMEOUT_DEFAULT_MS = 8_000;

/**
 * Contexto corto (blueprint §6, pantalla 16): al LLM viajan solo los
 * últimos mensajes, no la sesión entera. El system de identidad va aparte
 * y no cuenta para este tope (issue #19).
 */
const MAX_MENSAJES_CONTEXTO = 12;

export function crearSesion(paquete: PaqueteReglas = PAQUETE_BORRADOR): SesionChat {
  return {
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

/**
 * Orquesta un turno de chat: detector → (guión | LLM) → filtro → fallback.
 * En rojo / info_insuficiente nunca llama al LLM (blueprint §7, issue #3).
 * En verde / amarillo inyecta siempre el system de identidad (issue #19).
 */
export async function conversar(
  sesion: SesionChat,
  mensaje: string,
  proveedor: ProveedorIA,
  opts: OpcionesConversar = {},
): Promise<ResultadoTurno> {
  const senales: Senal[] = opts.senales ?? [{ tipo: 'texto', texto: mensaje }];
  const evaluacion = sesion.seguridad.aplicar(senales);
  const banda = evaluacion.banda;

  if (banda === 'rojo' || banda === 'info_insuficiente') {
    const respuesta = guionEstatico(banda, evaluacion.reglasDisparadas);
    registrar(sesion, mensaje, respuesta);
    return baseResultado({
      respuesta,
      banda,
      origen: 'guion_estatico',
      llmInvocado: false,
    });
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

  try {
    const res = await conTimeout(
      // sintetico jamás se asume: lo declara el borde de la app (ADR-0004).
      proveedor.responder(historialParaLlm, { sintetico: opts.sintetico ?? false }),
      timeoutMs,
    );
    const filtro = filtroSalida(res.contenido);
    if (!filtro.ok) {
      const respuesta = fallbackPorBanda(banda);
      registrar(sesion, mensaje, respuesta);
      return baseResultado({
        respuesta,
        banda,
        origen: 'filtro_salida',
        llmInvocado: true,
        motivo: filtro.motivo,
      });
    }
    registrar(sesion, mensaje, res.contenido);
    return baseResultado({
      respuesta: res.contenido,
      banda,
      origen: 'llm',
      llmInvocado: true,
    });
  } catch (e) {
    const respuesta = fallbackPorBanda(banda);
    registrar(sesion, mensaje, respuesta);
    return baseResultado({
      respuesta,
      banda,
      origen: 'fallback',
      llmInvocado: true,
      motivo: e instanceof Error ? e.message : String(e),
    });
  }
}
