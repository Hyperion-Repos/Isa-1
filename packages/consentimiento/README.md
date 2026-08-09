# `@isa/consentimiento`

Contrato de consentimientos granulares (append-only) entre Experiencia (pantalla 5) y Datos (bóveda).

## Implementaciones

| Modo | Clase | Cuándo |
|---|---|---|
| `memoria` (default) | `AlmacenEnMemoria` | Dev, CI, UI sin Supabase |
| `supabase` | `AlmacenSupabase` | `NEXT_PUBLIC_ALMACEN=supabase` |

Factory: `crearAlmacenConsentimientos()`.

## Tests de contrato

Los **mismos 6 casos** corren contra memoria siempre, y contra Supabase si hay proyecto:

```bash
# siempre
npm run test -w @isa/consentimiento

# contra Supabase local (tras issue #7)
npx supabase start
# exportar NEXT_PUBLIC_SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY desde `npx supabase status -o env`
npm run test -w @isa/consentimiento
```

Sin esas variables, el archivo `almacen.supabase.test.ts` se omite (`describe.skipIf`).
