/**
 * Verifica invariantes de #7 contra un proyecto Supabase (local o cloud).
 *
 * Requisitos en el entorno:
 *   NEXT_PUBLIC_SUPABASE_URL
 *   NEXT_PUBLIC_SUPABASE_ANON_KEY
 *   SUPABASE_SERVICE_ROLE_KEY
 *
 * Uso:
 *   node supabase/scripts/verificar-aislamiento.mjs
 *
 * Criterio: el usuario B no puede leer consentimientos del usuario A;
 * UPDATE/DELETE sobre consentimientos fallan (append-only).
 */

import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !anon || !service) {
  console.error(
    'Faltan NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY o SUPABASE_SERVICE_ROLE_KEY',
  );
  process.exit(2);
}

const admin = createClient(url, service, {
  auth: { autoRefreshToken: false, persistSession: false },
});

/** Cliente anon aparte: nunca hacer signIn sobre `admin` (perdería la service role). */
const anonAuth = createClient(url, anon, {
  auth: { autoRefreshToken: false, persistSession: false },
});

function clientAs(accessToken) {
  return createClient(url, anon, {
    global: { headers: { Authorization: `Bearer ${accessToken}` } },
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

async function crearUsuario(email) {
  const password = 'IsaTest-synthetic-only-1';
  const { data, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });
  if (error) throw error;
  const { data: session, error: signErr } = await anonAuth.auth.signInWithPassword({
    email,
    password,
  });
  if (signErr) throw signErr;
  await anonAuth.auth.signOut();
  return { user: data.user, accessToken: session.session.access_token };
}

async function wellbeingDe(authUserId) {
  const { data, error } = await admin
    .schema('identidad')
    .from('cuentas')
    .select('wellbeing_user_id')
    .eq('auth_user_id', authUserId)
    .single();
  if (error) throw error;
  return data.wellbeing_user_id;
}

async function main() {
  const stamp = Date.now();
  const a = await crearUsuario(`isa-a-${stamp}@example.test`);
  const b = await crearUsuario(`isa-b-${stamp}@example.test`);
  const wbA = await wellbeingDe(a.user.id);

  const clientA = clientAs(a.accessToken);
  const clientB = clientAs(b.accessToken);

  const { error: insertErr } = await clientA.schema('boveda').from('consentimientos').insert({
    wellbeing_user_id: wbA,
    permiso: 'chat',
    estado: 'otorgado',
    version_politica: 'pol-v1',
  });
  if (insertErr) throw insertErr;

  const { data: vistosPorB, error: readBErr } = await clientB
    .schema('boveda')
    .from('consentimientos')
    .select('id, wellbeing_user_id');
  if (readBErr) throw readBErr;
  if (vistosPorB.length !== 0) {
    throw new Error(
      `FALLO aislamiento: B vio ${vistosPorB.length} fila(s) de consentimientos ajenos`,
    );
  }

  const { data: propios, error: readAErr } = await clientA
    .schema('boveda')
    .from('consentimientos')
    .select('id');
  if (readAErr) throw readAErr;
  if (!propios?.length) throw new Error('A no pudo leer sus propios consentimientos');

  const id = propios[0].id;
  const { error: updErr } = await clientA
    .schema('boveda')
    .from('consentimientos')
    .update({ estado: 'revocado' })
    .eq('id', id);
  if (!updErr) {
    throw new Error('FALLO append-only: UPDATE sobre consentimientos no fue rechazado');
  }

  const { error: delErr } = await clientA
    .schema('boveda')
    .from('consentimientos')
    .delete()
    .eq('id', id);
  if (!delErr) {
    throw new Error('FALLO append-only: DELETE sobre consentimientos no fue rechazado');
  }

  await admin.auth.admin.deleteUser(a.user.id);
  await admin.auth.admin.deleteUser(b.user.id);

  console.log('OK — aislamiento RLS y append-only de consentimientos verificados');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
