# QA — Issue #8 (AlmacenSupabase)

**Fecha:** 2026-08-09  
**PR implementación:** https://github.com/MEDINAX-JUAN/Isa/pull/17  
**Rama:** `carril3/almacen-supabase` @ `21311b0`  
**Depende de:** #7 / PR #16 (incluido como ancestor en la rama)

## RESULTADO

```text
PASS (con CI remoto BLOCKED + riesgo de scope en el PR)
```

Implementación del adaptador **lista para revisión** tras merge de #7. **No mergear #8 a main antes que #7.**

---

### Pruebas ejecutadas

* Contrato memoria: 6/6 en `almacen.test.ts`
* Contrato Supabase local: 6/6 en `almacen.supabase.test.ts` (mismos casos)
* Factory: `undefined`/`otra`/`memoria` → memoria; `supabase` → supabase; supabase sin URL/anon → error
* Wiring: `apps/web/lib/almacen.ts` + dep `@isa/consentimiento`; home solo muestra modo (UI carril 2 pantalla 5 aún no existe)
* Diff: no redefine migraciones SQL (reutiliza #7)
* Suite local: build + typecheck + test (safety-router 41, territorio 11, consentimiento 12)

### Evidencia

* Vitest: `Test Files 2 passed` / `Tests 12 passed`
* Factory: `UNDEF memoria`, `INST_MEM AlmacenEnMemoria`, `SB_NO_ENV_ERR true`, `INST_SB true`
* Comentario de dependencia en PR #17: https://github.com/MEDINAX-JUAN/Isa/pull/17#issuecomment-5234482230

### Problemas encontrados

* **Scope del PR vs main:** el diff de PR #17 incluye archivos de #7. Esperado por ancestor; merge order obligatorio #7 → #8.
* **CI GitHub:** sin checks en fork (`BLOCKED` remoto).
* Tests Supabase del contrato usan `service_role` (semántica append-only del adapter). Aislamiento RLS usuario-a-usuario queda cubierto por #7/`test:rls`, no por el JWT anon en estos 6 tests.

### Correcciones realizadas

* Ninguna en código. Comentario de scope añadido en PR #17.

### Riesgos pendientes

* Merge prematuro de #8 mezclaría #7+#8 en un solo squash confuso.
* Pantalla 5 (carril 2) aún no consume el factory en producción de producto; wiring está listo.

### Matriz criterios #8

| Criterio | Cómo | Resultado |
|---|---|---|
| 6 tests contrato memoria | vitest | PASS |
| 6 tests contrato Supabase | vitest + local SB | PASS |
| Semántica append-only | contrato revocar/historial | PASS |
| Factory env | tsx script | PASS |
| Wiring sin acoplar UI a SB | revisión archivos | PASS |
| No rediseña BD | diff vs #7 | PASS |
| CI GitHub | gh pr checks | BLOCKED |
| Scope PR limpio vs main | diff name-only | FAIL hasta merge #7 |

### Veredicto envío a review

**SÍ revisar código del adaptador**, pero **NO mergear** hasta que #7 esté en `main`. Preferible rebase/recorte del PR tras merge de #16.
