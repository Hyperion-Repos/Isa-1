# Supabase — Carril 3 (issue #7)

Migraciones versionadas del modelo v1 (`identidad` / `boveda`) según `docs/arquitectura.md` §3 y ADR-0002.

## Local

```bash
npx supabase start
npx supabase db reset   # aplica migrations/
```

Variables (ver `.env.example`):

```bash
npx supabase status -o env
# exportar URL, anon key y service_role
npm run test:rls
```

`npm run test:rls` prueba que el usuario B **no** lee consentimientos de A y que UPDATE/DELETE estánen (append-only).

## Cloud

El líder crea el proyecto; enlazar con `npx supabase link` y `npx supabase db push`.
Ninguna clave real entra al repo.
