import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { AlmacenEnMemoria } from './memoria';
import { AlmacenSupabase } from './supabase';
import type { AlmacenConsentimientos } from './types';

export type ModoAlmacen = 'memoria' | 'supabase';

export function modoAlmacenDesdeEnv(
  valor: string | undefined = process.env.NEXT_PUBLIC_ALMACEN,
): ModoAlmacen {
  return valor === 'supabase' ? 'supabase' : 'memoria';
}

/**
 * Elige implementación por entorno. Default: memoria (dev / tests / CI).
 * Con `NEXT_PUBLIC_ALMACEN=supabase` exige URL + anon key.
 */
export function crearAlmacenConsentimientos(opciones?: {
  modo?: ModoAlmacen;
  client?: SupabaseClient;
}): AlmacenConsentimientos {
  const modo = opciones?.modo ?? modoAlmacenDesdeEnv();
  if (modo === 'memoria') return new AlmacenEnMemoria();

  if (opciones?.client) return new AlmacenSupabase(opciones.client);

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anon) {
    throw new Error(
      'NEXT_PUBLIC_ALMACEN=supabase requiere NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY',
    );
  }
  return new AlmacenSupabase(createClient(url, anon));
}
