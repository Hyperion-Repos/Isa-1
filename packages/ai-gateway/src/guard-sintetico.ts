import type { OpcionesIA } from './types';

/**
 * Error cuando se intenta llamar a un proveedor real sin marcar el
 * contenido como sintético (ADR-0004 / acta §6).
 */
export class ErrorContenidoNoSintetico extends Error {
  readonly codigo = 'CONTENIDO_NO_SINTETICO' as const;

  constructor(mensaje = 'El contenido no está marcado como sintético (opciones.sintetico !== true). Ningún dato real puede viajar al proveedor LLM.') {
    super(mensaje);
    this.name = 'ErrorContenidoNoSintetico';
  }
}

/**
 * Barrera antes de cualquier llamada a un proveedor real.
 * Lanza si `opciones.sintetico` no es estrictamente `true`.
 */
export function guardSintetico(opciones: OpcionesIA): void {
  if (opciones.sintetico !== true) {
    throw new ErrorContenidoNoSintetico();
  }
}
