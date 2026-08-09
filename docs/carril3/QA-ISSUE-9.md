# QA — Issue #9 (Staging Vercel)

**Fecha:** 2026-08-09  
**PR implementación:** https://github.com/MEDINAX-JUAN/Isa/pull/18  
**Rama:** `carril3/staging-vercel` @ `45595f6`  
**URL documentada:** https://isa-staging.vercel.app

## RESULTADO

```text
PASS (parcial) / BLOCKED en auto-deploy upstream y smoke teléfono offline
```

La URL de staging **existe y sirve la PWA** (home, crisis, manifest, SW activo). El DoD completo de “merge a main → deploy automático” y “probado en celular offline” **no** está cerrado.

---

### Pruebas ejecutadas

* Parse real de `vercel.json` (sin BOM; `JSON.parse` OK)
* Workflow YAML: trigger `main`, `if` sobre secrets Vercel
* `npm ci` + `npm run build -w web` en rama #9
* HTTP 200: `/`, `/crisis`, `/crisis/cerca`, `/crisis/sin-llamar`, `/manifest.webmanifest`, `/sw.js`
* `vercel project ls` → proyecto `isa-staging` → alias `https://isa-staging.vercel.app` status Ready
* Browser CDP: Service Worker `active: true`, script `…/sw.js`
* Contenido SW precachea rutas de crisis; manifest válido
* Suite local typecheck/test (safety-router 41, territorio 11) sin regresión
* Intento listar secrets de `MEDINAX-JUAN/Isa` → 403 (sin permiso)

### Evidencia

* `BOM false` / `JSON_OK` con `framework=nextjs`, `npm ci`, `npm run build -w web`, `outputDirectory=apps/web/.next`
* HTTP: todas las rutas críticas → `200`
* SW registration: `{"scope":"https://isa-staging.vercel.app/","active":true,"scriptURL":"https://isa-staging.vercel.app/sw.js"}`
* Inspect: deployment Ready, aliases incluyen `isa-staging.vercel.app`

### Problemas encontrados

* **Auto-deploy desde `main` en upstream:** workflow se salta sin secrets; no se pudo verificar si `VERCEL_*` existen (403). Estado: **BLOCKED** para ese subcriterio.
* **Smoke offline en celular real:** no ejecutado aquí → **BLOCKED** (checklist en `docs/carril3/smoke-staging.md`).
* **CI GitHub del PR #18:** sin checks en fork.
* Staging vive bajo cuenta/proyecto Vercel de Mateo (`mateo181230-8480s-projects`), no necesariamente org Hyperion.

### Correcciones realizadas

* Ninguna — `vercel.json` actual es JSON válido (el error histórico de BOM/`Couldn't parse` no se reproduce).

### Riesgos pendientes

* Configurar secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` en el repo upstream y un push de prueba a main tras merge.
* Completar smoke teléfono (modo avión + `/crisis`).
* Alinear ownership del proyecto Vercel con el equipo si se requiere.

### Matriz criterios #9

| Criterio | Cómo | Resultado |
|---|---|---|
| vercel.json válido | JSON.parse | PASS |
| Proyecto Vercel existe | vercel ls/inspect | PASS |
| Build monorepo | npm run build -w web | PASS |
| URL responde + crisis/PWA | HTTP + CDP SW | PASS |
| Deploy automático desde main | secrets + workflow | BLOCKED |
| Smoke teléfono offline | dispositivo real | BLOCKED |
| CI GitHub PR | gh pr checks | BLOCKED |
| ADR-0006 documentado | archivo en PR | PASS |

### Veredicto envío a review

**SÍ revisar PR #18** como staging usable (URL real). **NO declarar DoD #9 cerrado** hasta secrets upstream + smoke celular.
