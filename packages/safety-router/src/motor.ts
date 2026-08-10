import { normalizar } from './normalizar';
import type { Banda, Evaluacion, EventoSesion, PaqueteReglas, Senal } from './types';

/**
 * Orden de severidad. `info_insuficiente` es MÁS severa que verde a
 * propósito: la incertidumbre nunca se convierte en verde (blueprint §7).
 */
const SEVERIDAD: Record<Banda, number> = {
  verde: 0,
  info_insuficiente: 1,
  amarillo: 2,
  rojo: 3,
};

export function maxBanda(a: Banda, b: Banda): Banda {
  return SEVERIDAD[b] > SEVERIDAD[a] ? b : a;
}

/**
 * Evalúa un lote de señales contra el paquete de reglas.
 * Determinista y sin estado: mismas señales + mismo paquete = misma banda.
 * Las reglas solo pueden SUBIR la banda; nada la baja.
 */
export function evaluarSenales(senales: Senal[], paquete: PaqueteReglas): Evaluacion {
  let banda: Banda = 'verde';
  const disparadas = new Set<string>();

  for (const senal of senales) {
    if (senal.tipo === 'baja_confianza') {
      banda = maxBanda(banda, 'info_insuficiente');
      continue;
    }

    if (senal.tipo === 'texto') {
      const texto = normalizar(senal.texto ?? '').trim();
      if (texto === '') {
        banda = maxBanda(banda, 'info_insuficiente');
        continue;
      }
      for (const regla of paquete.reglas) {
        if (!regla.patrones) continue;
        for (const patron of regla.patrones) {
          if (new RegExp(patron, 'i').test(texto)) {
            banda = maxBanda(banda, regla.banda);
            disparadas.add(regla.id);
            break;
          }
        }
      }
      continue;
    }

    if (senal.tipo === 'cuestionario') {
      for (const regla of paquete.reglas) {
        if (!regla.item) continue;
        if (
          regla.item.instrumento === senal.instrumento &&
          regla.item.itemId === senal.itemId &&
          (senal.valor ?? 0) >= regla.item.valorMinimo
        ) {
          banda = maxBanda(banda, regla.banda);
          disparadas.add(regla.id);
        }
      }
    }
  }

  return {
    banda,
    reglasDisparadas: [...disparadas],
    paquete: { id: paquete.id, version: paquete.version, estado: paquete.estado },
  };
}

/**
 * Máquina de estados de una sesión: la banda solo escala.
 * Bajar exige `resetPorProtocolo`, una decisión humana o de protocolo
 * registrada — nunca automática, y nunca directa de rojo a verde.
 */
export class SesionSeguridad {
  #banda: Banda = 'verde';
  #historial: EventoSesion[] = [];

  constructor(private readonly _paquete: PaqueteReglas) {}

  get banda(): Banda {
    return this.#banda;
  }

  /** Paquete de reglas de la sesión (p. ej. doble chequeo post-LLM sin mutar estado). */
  get paquete(): PaqueteReglas {
    return this._paquete;
  }

  get historial(): readonly EventoSesion[] {
    return this.#historial;
  }

  aplicar(senales: Senal[]): Evaluacion {
    const evaluacion = evaluarSenales(senales, this._paquete);
    this.#banda = maxBanda(this.#banda, evaluacion.banda);
    this.#historial.push({
      tipo: 'evaluacion',
      banda: this.#banda,
      detalle: evaluacion.reglasDisparadas.join(',') || 'sin_reglas',
    });
    return { ...evaluacion, banda: this.#banda };
  }

  /**
   * Baja la banda por decisión de protocolo (p. ej. la ruta de crisis se
   * completó y el guión aprobado lo permite). Desde rojo solo se baja a
   * amarillo: la vuelta a verde ocurre en una sesión nueva o por un segundo
   * reset, siempre registrado.
   */
  resetPorProtocolo(motivo: string, autorizadoPor: string): Banda {
    this.#banda = this.#banda === 'rojo' ? 'amarillo' : 'verde';
    this.#historial.push({
      tipo: 'reset_por_protocolo',
      banda: this.#banda,
      detalle: `${motivo} · autorizado por: ${autorizadoPor}`,
    });
    return this.#banda;
  }
}
