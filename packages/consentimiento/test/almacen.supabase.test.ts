import { createClient } from '@supabase/supabase-js';
import { afterAll, describe } from 'vitest';
import { AlmacenSupabase } from '../src/supabase';
import { definirContrato } from './contrato';

/**
 * Contrato contra Supabase. Se activa solo si hay URL + service role
 * (p. ej. tras `npx supabase start`). En CI sin Supabase se omite.
 */
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
const correr = Boolean(url && service);

const admin = correr
  ? createClient(url!, service!, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
  : null;

const usuariosCreados: string[] = [];

async function wellbeingDe(authUserId: string): Promise<string> {
  const { data, error } = await admin!
    .schema('identidad')
    .from('cuentas')
    .select('wellbeing_user_id')
    .eq('auth_user_id', authUserId)
    .single();
  if (error) throw error;
  return data.wellbeing_user_id as string;
}

async function crearParUsuarios() {
  const stamp = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const password = 'IsaTest-synthetic-only-1';
  const mk = async (tag: string) => {
    const email = `isa-contrato-${tag}-${stamp}@example.test`;
    const { data, error } = await admin!.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });
    if (error) throw error;
    usuariosCreados.push(data.user.id);
    return wellbeingDe(data.user.id);
  };
  const u1 = await mk('a');
  const u2 = await mk('b');
  // service_role: mismos invariantes de append-only; RLS se verifica en npm run test:rls (#7)
  return {
    almacen: new AlmacenSupabase(admin!),
    u1,
    u2,
  };
}

describe.skipIf(!correr)('AlmacenConsentimientos — contrato (supabase)', () => {
  afterAll(async () => {
    for (const id of usuariosCreados) {
      await admin!.auth.admin.deleteUser(id);
    }
  });

  definirContrato(crearParUsuarios);
});
