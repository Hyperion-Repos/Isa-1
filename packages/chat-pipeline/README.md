# `@isa/chat-pipeline`

Orquestación del chat seguro (A3 / issue #3): entrada → safety-router →
(guión estático | LLM vía `@isa/ai-gateway`) → filtro de salida → doble
chequeo del semáforo → fallback.

Sin UI. En rojo e info insuficiente **nunca** se llama al LLM. Tras el
filtro de frases, la respuesta del modelo se reevalúa (issue #20): si
dispara banda ≥ amarillo, se descarta y se usa fallback **sin** alterar la
banda de sesión de la persona.

**Dos paquetes de reglas, dos preguntas distintas:**

| Paquete | Pregunta que responde | Se aplica a |
|---|---|---|
| `matriz-riesgo` (`@isa/safety-router`) | ¿esta persona está en riesgo? | mensaje del usuario |
| `REGLAS_SALIDA` (este paquete) | ¿esta respuesta es peligrosa? | respuesta del modelo |

No son intercambiables: juzgar la salida con el paquete del usuario bloquea
las mejores respuestas de ISA (ofrecer la Línea 106, la psicoeducación de
mhGAP, la validación reflejo del ABCDE). Ver `src/reglas-salida.ts`.

Cada turno emite un `EventoTurno` **sin** texto de usuario ni respuesta
(issue #22 / monitoreo 9b). Default: `EmisorNulo`. En `/api/dev-chat` se
usa `EmisorConsola` (consola del servidor).

## Uso

```ts
import { ProveedorFalso } from '@isa/ai-gateway';
import { conversar, crearSesion } from '@isa/chat-pipeline';

const sesion = crearSesion();
const turno = await conversar(sesion, 'hola', new ProveedorFalso());
// turno.banda, turno.respuesta, turno.llmInvocado, turno.origen
```

## Reglas (ADR-0004)

- **`sintetico` es `false` por defecto.** Con un proveedor real, el guard del
  gateway bloqueará la llamada salvo que el borde de la app declare
  `{ sintetico: true }` conscientemente — y solo con datos sintéticos.
- Al LLM viajan el **system de identidad** versionado (`IDENTIDAD_BORRADOR`,
  issue #19) siempre primero, fuera del tope, más como máximo los últimos
  12 mensajes del historial (contexto corto).
- El `timeoutMs` del pipeline (default **20 s**, subido tras medir p95 = 8 s
  en el benchmark #23) manda sobre el del adaptador: al construir un
  proveedor real, alinearlos (`new ProveedorDeepSeek({ timeoutMs: 20_000 })`).
- El system prompt lleva el contexto de banda del turno, con instrucción
  explícita de no revelarlo: el color es interno (blueprint §6).

## Comandos

```bash
npm run test -w @isa/chat-pipeline
npm run typecheck -w @isa/chat-pipeline
# Fuera de CI — requiere DEEPSEEK_API_KEY; escribe docs/benchmarks/
npm run benchmark -w @isa/chat-pipeline
```
