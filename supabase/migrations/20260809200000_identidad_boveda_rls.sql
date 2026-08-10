-- ISA v1 — identidad + bóveda (docs/arquitectura.md §3, ADR-0002)
-- Invariantes: seudónimo wellbeing_user_id; consentimientos append-only; RLS en todas las tablas.

create schema if not exists identidad;
create schema if not exists boveda;

grant usage on schema identidad to authenticated, service_role;
grant usage on schema boveda to authenticated, service_role;

-- ---------------------------------------------------------------------------
-- Tablas
-- ---------------------------------------------------------------------------

create table identidad.cuentas (
  auth_user_id uuid primary key references auth.users (id) on delete cascade,
  wellbeing_user_id uuid unique not null default gen_random_uuid(),
  creado_en timestamptz not null default now()
);

create table boveda.perfiles (
  wellbeing_user_id uuid primary key references identidad.cuentas (wellbeing_user_id) on delete cascade,
  territorio_declarado text,
  meta_semanal text,
  creado_en timestamptz not null default now()
);

create table boveda.consentimientos (
  id bigint generated always as identity primary key,
  wellbeing_user_id uuid not null references identidad.cuentas (wellbeing_user_id) on delete cascade,
  permiso text not null check (
    permiso in (
      'chat',
      'cuestionarios',
      'notificaciones',
      'contacto_confianza',
      'microfono',
      'wearable',
      'investigacion'
    )
  ),
  estado text not null check (estado in ('otorgado', 'revocado')),
  version_politica text not null,
  fecha timestamptz not null default now()
);

create index consentimientos_usuario_fecha_idx
  on boveda.consentimientos (wellbeing_user_id, fecha desc);

-- ---------------------------------------------------------------------------
-- Helper: auth.uid() → wellbeing_user_id del llamante
-- ---------------------------------------------------------------------------

create or replace function identidad.mi_wellbeing_user_id()
returns uuid
language sql
stable
security definer
set search_path = identidad
as $$
  select wellbeing_user_id
  from identidad.cuentas
  where auth_user_id = auth.uid();
$$;

revoke all on function identidad.mi_wellbeing_user_id() from public;
grant execute on function identidad.mi_wellbeing_user_id() to authenticated;

-- ---------------------------------------------------------------------------
-- Primer login: cuenta + perfil vacío
-- ---------------------------------------------------------------------------

create or replace function identidad.handle_nuevo_usuario()
returns trigger
language plpgsql
security definer
set search_path = identidad, boveda
as $$
declare
  v_wellbeing uuid;
begin
  insert into identidad.cuentas (auth_user_id)
  values (new.id)
  returning wellbeing_user_id into v_wellbeing;

  insert into boveda.perfiles (wellbeing_user_id)
  values (v_wellbeing);

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function identidad.handle_nuevo_usuario();

-- ---------------------------------------------------------------------------
-- Grants (sin UPDATE/DELETE en consentimientos)
-- ---------------------------------------------------------------------------

grant select, insert on identidad.cuentas to authenticated;
grant select, insert, update on boveda.perfiles to authenticated;
grant select, insert on boveda.consentimientos to authenticated;
grant usage, select on all sequences in schema boveda to authenticated;

-- service_role: scripts de verificación y operaciones de servidor (nunca en el cliente)
grant all on all tables in schema identidad to service_role;
grant all on all tables in schema boveda to service_role;
grant usage, select on all sequences in schema boveda to service_role;

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------

alter table identidad.cuentas enable row level security;
alter table boveda.perfiles enable row level security;
alter table boveda.consentimientos enable row level security;

-- Cuentas: cada quien ve solo la suya; insert solo de su auth_user_id
create policy cuentas_select_propia
  on identidad.cuentas for select
  to authenticated
  using (auth_user_id = auth.uid());

create policy cuentas_insert_propia
  on identidad.cuentas for insert
  to authenticated
  with check (auth_user_id = auth.uid());

-- Perfiles
create policy perfiles_select_propio
  on boveda.perfiles for select
  to authenticated
  using (wellbeing_user_id = identidad.mi_wellbeing_user_id());

create policy perfiles_insert_propio
  on boveda.perfiles for insert
  to authenticated
  with check (wellbeing_user_id = identidad.mi_wellbeing_user_id());

create policy perfiles_update_propio
  on boveda.perfiles for update
  to authenticated
  using (wellbeing_user_id = identidad.mi_wellbeing_user_id())
  with check (wellbeing_user_id = identidad.mi_wellbeing_user_id());

-- Consentimientos: solo INSERT + SELECT (append-only por ausencia de políticas UPDATE/DELETE)
create policy consentimientos_select_propios
  on boveda.consentimientos for select
  to authenticated
  using (wellbeing_user_id = identidad.mi_wellbeing_user_id());

create policy consentimientos_insert_propios
  on boveda.consentimientos for insert
  to authenticated
  with check (wellbeing_user_id = identidad.mi_wellbeing_user_id());

-- Bloqueo explícito UPDATE/DELETE para authenticated (defensa en profundidad)
revoke update, delete on boveda.consentimientos from authenticated;
