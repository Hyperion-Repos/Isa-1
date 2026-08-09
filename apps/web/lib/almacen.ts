import { crearAlmacenConsentimientos, type AlmacenConsentimientos } from '@isa/consentimiento';

/**
 * Punto único de wiring: Experiencia importa esto; el modo lo decide el env.
 * `NEXT_PUBLIC_ALMACEN=supabase` | `memoria` (default).
 */
let instancia: AlmacenConsentimientos | undefined;

export function obtenerAlmacenConsentimientos(): AlmacenConsentimientos {
  if (!instancia) instancia = crearAlmacenConsentimientos();
  return instancia;
}
