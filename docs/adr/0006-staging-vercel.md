# ADR-0006 — Staging automático en Vercel

**Estado:** aceptada · **Fecha:** 2026-08-09 · **Issue:** #9

**Contexto:** el equipo necesita una URL actualizada en cada merge a `main` para demos y prueba de la PWA (manifest, service worker, `/crisis` offline). Candidatos: Vercel (natural para Next.js) o Node en Hostinger (ya usado por Hyperion).

**Decisión:** **Vercel** como host de staging.

Razones:
- Integración nativa con Next.js 15 (App Router) y monorepos npm workspaces.
- Deploy por push a `main` vía GitHub Action + proyecto Vercel (sin secretos en el repo).
- Preview de PRs opcional más adelante; staging fijo desde `main`.

Hostinger Node queda como alternativa si el piloto exige el mismo VPS que Hyperion; reabrir ADR si el líder lo impone.

**Consecuencias:**
- Variables (`NEXT_PUBLIC_SUPABASE_*`, `NEXT_PUBLIC_ALMACEN`, etc.) solo en el dashboard Vercel / secrets de GitHub Actions.
- El monorepo se construye desde la raíz (`npm run build -w web`); `vercel.json` declara `outputDirectory: apps/web/.next`.
- URL de staging del equipo: https://isa-staging.vercel.app (proyecto Vercel `isa-staging`).
- Validación completa con Supabase en staging depende de #7+#8; este ADR no bloquea desplegar la PWA A1 actual.
