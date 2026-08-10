# Carril 3 — Fase 0 reconocimiento

**Fecha:** 2026-08-09  
**Alcance:** issues #7 / #8 / #9  
**Método:** fallback (Graphify CLI bloqueado por App Control; sin `graphify-out/graph.json`). Lectura de `origin/main` + docs + imports.

## Inventario de entidades

| Entidad | Existe en código | Documentada | Persistida | Sensibilidad | RLS |
|---|---|---|---|---|---|
| Auth user (`auth.users`) | no (Supabase) | sí (implícito ADR-0002 / issue #7) | no en repo | Alta (correo) | n/d (Supabase Auth) |
| Cuenta (`identidad.cuentas`) | no | sí (`docs/arquitectura.md` §3) | no | Alta (puente identidad) | requerida (#7) |
| Perfil (`boveda.perfiles`) | no | sí (§3) | no | Alta (bienestar) | requerida (#7) |
| Consentimiento (`boveda.consentimientos`) | contrato + `AlmacenEnMemoria` | sí (§3 + `types.ts`) | solo memoria | Alta (auditoría) | requerida; append-only |
| Semáforo / territorio / AI gateway | sí (packages) | sí | n/a (no bóveda A2) | n/a | n/a |

## Modelo confirmado (docs ↔ contrato)

```text
auth.users
   └── identidad.cuentas (auth_user_id PK → wellbeing_user_id UNIQUE)
            │
            ├── boveda.perfiles (wellbeing_user_id PK)
            └── boveda.consentimientos (wellbeing_user_id, permiso, estado, version_politica, fecha)
                 evidencia = historial append-only
```

- **Confirmado:** SQL v1 en arquitectura §3; permisos alineados con `PERMISOS` en `@isa/consentimiento`; ADR-0002 un proyecto / dos esquemas.
- **Inferido:** trigger de primer login (issue #7; no está en el SQL §3); helper RLS `auth.uid() → wellbeing_user_id`; sin FK explícita consentimientos→perfiles en el doc.
- **Por decidir:** proyecto Supabase cloud del líder; host staging (Vercel vs Hostinger).

## Grafo de consumo (Confirmado)

- `apps/web` → `@isa/safety-router`, `@isa/territorio` (crisis, `/dev/router`)
- `apps/web` **no** depende aún de `@isa/consentimiento`
- `@isa/chat-pipeline` → `@isa/ai-gateway` + `@isa/safety-router`
- `@isa/consentimiento` → cero deps; solo memoria
- **No existe** carpeta `supabase/`

## Gaps / riesgos

- Diagrama arquitectura §2 aún dice AI gateway «por crear»; en main ya existe (`@isa/ai-gateway`, `@isa/chat-pipeline`).
- Conflicto de ramas: #8 toca `packages/consentimiento` + wiring `apps/web`; #9 toca README/CI/deploy; #7 toca `supabase/` + `.env.example` — overlap bajo si se respetan fronteras.
- Validación completa staging+Supabase requiere #7+#8; #9 puede desplegar la PWA actual sola.

## Clasificación de supuestos

| Ítem | Categoría |
|---|---|
| Modelo §3 + append-only + RLS por `wellbeing_user_id` | Confirmado |
| Trigger crea cuenta+perfil al signup | Inferido (issue #7) |
| Staging en Vercel | Inferido → decidir en ADR-0006 |
| Credenciales Supabase cloud listas | Por decidir (líder) |
