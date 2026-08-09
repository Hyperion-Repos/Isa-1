# `@isa/ai-gateway`

Único punto de acceso a proveedores LLM (ADR-0004). Interfaz `ProveedorIA`
con `ProveedorFalso` (tests/UI) y `ProveedorDeepSeek` detrás de `guardSintetico()`.

## Uso

```ts
import { ProveedorFalso, ProveedorDeepSeek } from '@isa/ai-gateway';

const falso = new ProveedorFalso();
await falso.responder([{ rol: 'usuario', contenido: 'hola' }], { sintetico: true });

// Proveedor real: sin sintetico: true lanza ErrorContenidoNoSintetico.
// Timeout configurable (default 30 s); timeout y fallos de red → ErrorDeepSeek.
const ds = new ProveedorDeepSeek({ timeoutMs: 15_000 });
await ds.responder(mensajes, { sintetico: true });
```

## API key (solo local / servidor)

```bash
# Nunca la subas al repo (.env ya está en .gitignore)
export DEEPSEEK_API_KEY=sk-...
```

En Windows (PowerShell): `$env:DEEPSEEK_API_KEY = "sk-..."`

## Reglas

- En desarrollo y evaluación: solo datos sintéticos (`sintetico: true`).
- Ningún dato de una persona real al proveedor hasta contrato verificado (acta §6).
- **Marcar `sintetico: true` sobre datos que no son sintéticos viola el ADR-0004 — no es un atajo.** El flag es un contrato declarativo; el pipeline de chat (#3) será el único llamador del gateway, y todo import nuevo de este paquete fuera del pipeline se cuestiona en review.
- Cambiar de proveedor = nueva implementación de `ProveedorIA`.

## Comandos

```bash
npm run test -w @isa/ai-gateway
npm run typecheck -w @isa/ai-gateway
```
