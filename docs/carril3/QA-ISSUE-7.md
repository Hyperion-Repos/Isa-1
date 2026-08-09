# QA — Issue #7 (Supabase esquemas + RLS)

**Fecha:** 2026-08-09  
**PR implementación:** https://github.com/MEDINAX-JUAN/Isa/pull/16  
**Rama:** `carril3/supabase-esquemas-rls` @ `9ee9308`  
**Auditor:** QA automatizado (datos sintéticos únicamente)

## RESULTADO

```text
PASS (con CI remoto BLOCKED)
```

Listo para **revisión humana de código**. No declarar “CI verde en GitHub” hasta que Actions corra en el PR (hoy sin checks en fork).

---

### Pruebas ejecutadas

* Inventario de archivos vs `main` (10 archivos: `supabase/`, `.env.example`, README, package*, docs/carril3/fase-0…)
* `npx supabase db reset` — migración `20260809200000_identidad_boveda_rls.sql` aplicada en limpio
* Contraste modelo vs `docs/arquitectura.md` §3 + ADR-0002 + `PERMISOS` del contrato
* `npm run test:rls` — aislamiento A/B + UPDATE/DELETE bloqueados
* Script extendido sintético: trigger primer login, segundo login sin duplicados, INSERT cruzado bloqueado
* `.env.example` sin secretos reales; grep sin tokens reales en el PR
* Suite local equivalente a CI: `npm run build` + `npm run typecheck` + `npm test`

### Evidencia

* `test:rls` → `OK — aislamiento RLS y append-only de consentimientos verificados`
* Extendido:
  * `TRIGGER_A true` / `TRIGGER_B true`
  * `CUENTAS_COUNT_A 1` / `PERFILES_COUNT_A 1` (sin duplicados tras re-login)
  * `CROSS_INSERT_A_AS_B BLOCKED:42501`
  * `OWN_INSERT_A OK`
  * `B_SEES_ROWS 0` / `A_SEES_ROWS 1`
* Build web OK; typecheck workspaces OK; tests: consentimiento 6, safety-router 41, territorio 11 (y suites carril 1 presentes en monorepo)

### Problemas encontrados

* **CI GitHub en PR #16:** `gh pr checks` → *no checks reported* (PR desde fork). Evidencia local sustituye, no CI remoto.
* Carpeta local `.vercel/` no pertenece a #7 (ignorada; no commiteada).

### Correcciones realizadas

* Ninguna — la implementación pasó las pruebas in-scope sin cambios.

### Riesgos pendientes

* Proyecto Supabase **cloud** del líder no validado (solo local).
* CI remoto debe ejecutarse tras merge o habilitando Actions en PRs de fork.
* Magic link UI no es parte de #7; solo trigger DB en signup/createUser.

### Matriz criterios #7

| Criterio | Cómo | Resultado |
|---|---|---|
| Migraciones reproducibles | `db reset` limpio | PASS |
| Schemas/tablas/constraints | SQL + reset | PASS |
| Modelo = arquitectura | revisión docs↔SQL | PASS |
| Append-only | test:rls UPDATE/DELETE | PASS |
| RLS A↛B | test:rls + extendido | PASS |
| Trigger cuenta+perfil | extendido | PASS |
| `.env.example` | inspección | PASS |
| Suite local CI | build/typecheck/test | PASS |
| CI GitHub | gh pr checks | BLOCKED |

### Veredicto envío a review

**SÍ enviar PR #16 a revisión de código.** Advertir en la review que CI GitHub aún no reporta checks en el fork.
