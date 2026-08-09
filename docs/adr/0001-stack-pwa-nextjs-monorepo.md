# ADR-0001 — PWA con Next.js en monorepo npm workspaces

**Estado:** aceptada · **Fecha:** 2026-08-09

**Contexto:** el blueprint (§9) pide «app móvil / PWA inicial» sin app nativa
antes de validar; el equipo son 3 devs JavaScript; la ruta de crisis debe
funcionar offline y actualizarse sin tiendas.

**Decisión:** PWA con Next.js (App Router) + React. Monorepo npm workspaces:
`apps/web` + `packages/*` (lógica pura sin dependencias de UI, testeada con
vitest). Un solo lenguaje (TypeScript estricto) en todo el repo.

**Consecuencias:** despliegue y rollback instantáneos; sin fricción de
stores; la lógica de seguridad vive en paquetes testeables independientes de
la UI. Costo aceptado: sin APIs nativas profundas (no se necesitan en v1).
