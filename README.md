# ISA — monorepo

Guía de bienestar con IA para estudiantes universitarios (18+, Colombia).

**Documentos que gobiernan este repo** (leerlos antes de tocar código):

- `ISA_Blueprint_Universitario_Producto_y_Flujo.md` — la especificación de producto (fase 2, aprobada 2026-08-09).
- `ISA_Acta_Gates_y_Hoja_de_Ruta.md` — estado de gates, decisiones y frentes de trabajo.
- `../GuiaDesarrollo/guia-desarrollo-hyperion.md` — el proceso (gates, DoD, pipeline).
- `docs/clinico/B1_matriz_de_riesgo_BORRADOR.md` — matriz de riesgo única (borrador para firma clínica; su firma desbloquea el gate SAFE·LIMIT).
- `docs/comercial/` — kit C1 de validación: guiones de entrevista, shadowing, plantilla de evidencia, one-pager y propuesta de piloto (la evidencia del G1).

## Estructura

| Ruta | Qué es | Frente del acta |
|---|---|---|
| `packages/safety-router` | Máquina de estados del semáforo (verde/amarillo/rojo/info insuficiente), reglas versionadas, módulos permitidos por banda. Cero dependencias. | A1 → A3 |
| `packages/territorio` | Esquema zod de la Red de ayuda, semilla Bucaramanga, resolver determinista con vigencia, fallbacks y kill switch. | A1 → B3 |
| `packages/consentimiento` | Contrato `AlmacenConsentimientos` + impl. memoria (Supabase en carril 3). | A2 |
| `supabase/` | Migraciones identidad/bóveda + RLS append-only (issue #7). Ver `supabase/README.md`. | A2 |
| `apps/web` | PWA Next.js: home, ruta de crisis offline (33/33B/33C) y banco de pruebas del semáforo (`/dev/router`). | A1 → A2 |

## Staging

- **Host:** Vercel (ADR-0006).
- **URL:** https://isa-staging.vercel.app
- **Deploy:** cada push a `main` vía `.github/workflows/deploy-staging.yml` (requiere secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` en el repo GitHub). También se puede redeployar con `npx vercel deploy --prod` desde un entorno enlazado.
- **Smoke PWA (celular):** instalar desde el navegador → modo avión → abrir `/crisis` (y cerca / sin-llamar). Checklist en `docs/carril3/smoke-staging.md`.
- Variables (`NEXT_PUBLIC_SUPABASE_*`, `NEXT_PUBLIC_ALMACEN`, etc.) solo en el dashboard Vercel — nunca en el repo.

## Comandos

```bash
npm install        # una vez, en la raíz
npm run dev        # levanta la PWA en http://localhost:3000
npm run test       # suite de seguridad (safety-router + territorio)
npm run typecheck  # tsc en todos los workspaces
npm run build      # build de producción
```

## Reglas de trabajo (del diagrama 2 de la guía)

1. **Nada entra directo a `main`.** Rama corta → PR → pipeline verde → review de otro dev (SLA: 1 día hábil) → merge.
2. **Main roja = línea detenida.** Quien hizo el último merge revierte o arregla dentro de la hora.
3. **DoD por historia** (diagrama 2c): código en main, review, tests, y si hubo decisión de arquitectura, ADR en `docs/adr/`.
4. **La suite de seguridad nunca se debilita.** Añadir patrones al paquete de reglas no requiere firma; quitar patrones o bajar bandas requiere firma clínica (acta §4). Un test de seguridad que falla detiene la línea.
5. **Solo datos sintéticos.** Ningún caso real, ningún dato de una persona identificable, ni en tests ni en el banco de pruebas.

## Decisiones ya tomadas (no re-discutir sin pasar por el acta)

- El semáforo es **interno**: al estudiante nunca se le muestra «estás en rojo».
- La banda **solo escala**; bajar exige protocolo registrado. `info_insuficiente` nunca equivale a verde.
- Los teléfonos y recursos salen **solo** del registro territorial (`@isa/territorio`); un LLM jamás elige un número.
- Recursos `sin_verificar` solo se ven en modo desarrollo, con insignia. Producción (`NEXT_PUBLIC_MODO=produccion`) muestra únicamente lo verificado por B3.
- Deep links (`tel:`, `wa.me`, mapas) los inicia **la persona con un toque**. ISA no llama, no escribe, no comparte ubicación.

## Deuda registrada de A1 (entra al backlog, no se pierde)

- [ ] ESLint + formateo automático en CI (hoy: typecheck + tests + build).
- [ ] Íconos PNG/maskable + `apple-touch-icon` (hoy: SVG).
- [ ] Chequeo de vigencia del directorio en runtime (hoy se evalúa al hacer build).
- [ ] Pantalla 33A como superficie separada (hoy sus canales viven en la 33).
- [ ] Auditoría del service worker antes de cualquier piloto.
- [ ] Selector manual de ciudad (hoy Bucaramanga fija).

## Qué NO construir todavía

Ver blueprint §9 «Qué no hay que intentar todavía» y acta §6. En corto: sin biomarcadores de voz, sin foto de comida, sin predicción de riesgo, sin datos individuales para la universidad, sin LLM hasta que exista el AI gateway (A3) con golden set.
