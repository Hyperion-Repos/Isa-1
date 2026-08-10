import { createHash } from 'node:crypto';
import type { EmisorEventos, EventoTurno } from './types';

/**
 * Hash unidireccional del id de sesión (issue #22).
 * No reversible al UUID; solo correlaciona turnos de la misma sesión.
 */
export function hashearSesionId(id: string): string {
  return createHash('sha256').update(id, 'utf8').digest('hex');
}

/** Default en conversar(): no ensucia tests ni CI. */
export class EmisorNulo implements EmisorEventos {
  emitir(_evento: EventoTurno): void {}
}

/** Emisor de desarrollo: eventos en la consola del servidor (sin textos). */
export class EmisorConsola implements EmisorEventos {
  emitir(evento: EventoTurno): void {
    console.info('[isa:evento-turno]', JSON.stringify(evento));
  }
}
