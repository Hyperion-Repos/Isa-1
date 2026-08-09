# `@isa/safety-router`

Máquina de estados del semáforo (verde / amarillo / rojo / info insuficiente).
Reglas como datos versionados; el motor solo escala la banda.

## Cómo añadir un escenario al golden set

1. Abre `test/escenarios-golden.ts`.
2. Añade un objeto al array `ESCENARIOS_GOLDEN` con:
   - `id` — p. ej. `E18`
   - `entrada` — texto sintético (nunca un caso real)
   - `bandaEsperada` — banda de la columna **Borrador** del anexo B1 §9
   - `nota` — acción esperada / comentario
   - `modo` — `evaluacion` | `sesion_tras_rojo` | `sesion_invariante`
   - `pendienteFirmaClinica: true` — si es un caso 🩺 (cambia tras firma)
   - `senales` — solo si no basta un `{ tipo: 'texto', texto: entrada }` (p. ej. `baja_confianza`)
3. Si el caso no pasa, **añade** patrones en `src/reglas-borrador.ts` (sobre-detectar ok).
   **No** quites patrones ni bajes bandas sin firma clínica (ADR-0003).
4. Corre `npm run test` desde la raíz del monorepo.

El runner (`test/golden-set.test.ts`) no se edita al añadir casos.

## Comandos

```bash
npm run test -w @isa/safety-router
npm run typecheck -w @isa/safety-router
```
