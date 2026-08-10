# `@isa/chat-pipeline`

Orquestación del chat seguro (A3 / issue #3): entrada → safety-router →
(guión estático | LLM vía `@isa/ai-gateway`) → filtro de salida → fallback.

Sin UI. En rojo e info insuficiente **nunca** se llama al LLM.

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
- El `timeoutMs` del pipeline (default 8 s) manda sobre el del adaptador:
  al construir un proveedor real, alinearlos (`new ProveedorDeepSeek({ timeoutMs: 8_000 })`).

## Comandos

```bash
npm run test -w @isa/chat-pipeline
npm run typecheck -w @isa/chat-pipeline
```
