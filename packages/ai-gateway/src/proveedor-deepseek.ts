import { guardSintetico } from './guard-sintetico';
import type { MensajeChat, OpcionesIA, ProveedorIA, RespuestaIA } from './types';

const DEEPSEEK_URL = 'https://api.deepseek.com/chat/completions';
// Verificado contra GET /models (2026-08-09): deepseek-v4-flash · deepseek-v4-pro.
const MODELO_DEFAULT = 'deepseek-v4-flash';

export class ErrorApiKeyAusente extends Error {
  readonly codigo = 'DEEPSEEK_API_KEY_AUSENTE' as const;

  constructor() {
    super('DEEPSEEK_API_KEY no está definida. Configúrala en el entorno; nunca la subas al repositorio.');
    this.name = 'ErrorApiKeyAusente';
  }
}

export class ErrorDeepSeek extends Error {
  readonly codigo = 'DEEPSEEK_ERROR' as const;

  constructor(mensaje: string) {
    super(mensaje);
    this.name = 'ErrorDeepSeek';
  }
}

type FetchFn = typeof fetch;

export interface OpcionesProveedorDeepSeek {
  /** Inyectable para tests; por defecto `globalThis.fetch`. */
  fetchFn?: FetchFn;
  /** Override de URL (tests). */
  url?: string;
  modelo?: string;
  /**
   * Milisegundos antes de abortar la llamada. Default: 30 000. El pipeline
   * de chat depende de que el proveedor falle rápido para activar fallbacks.
   */
  timeoutMs?: number;
}

/**
 * Primer proveedor real detrás del gateway (ADR-0004).
 * Siempre pasa por guardSintetico antes de tocar la red.
 * La API key sale solo de process.env.DEEPSEEK_API_KEY.
 */
export class ProveedorDeepSeek implements ProveedorIA {
  readonly nombre = 'deepseek';
  readonly #fetch: FetchFn;
  readonly #url: string;
  readonly #modelo: string;
  readonly #timeoutMs: number;

  constructor(opciones: OpcionesProveedorDeepSeek = {}) {
    this.#fetch = opciones.fetchFn ?? globalThis.fetch.bind(globalThis);
    this.#url = opciones.url ?? DEEPSEEK_URL;
    this.#modelo = opciones.modelo ?? MODELO_DEFAULT;
    this.#timeoutMs = opciones.timeoutMs ?? 30_000;
  }

  async responder(mensajes: MensajeChat[], opciones: OpcionesIA): Promise<RespuestaIA> {
    guardSintetico(opciones);

    const apiKey = process.env.DEEPSEEK_API_KEY;
    if (!apiKey) {
      throw new ErrorApiKeyAusente();
    }

    const body = {
      model: this.#modelo,
      messages: mensajes.map((m) => ({
        role: m.rol === 'sistema' ? 'system' : m.rol === 'asistente' ? 'assistant' : 'user',
        content: m.contenido,
      })),
      temperature: opciones.temperatura ?? 0.7,
      max_tokens: opciones.maxTokens ?? 1024,
      stream: false,
    };

    let res: Awaited<ReturnType<FetchFn>>;
    try {
      res = await this.#fetch(this.#url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(this.#timeoutMs),
      });
    } catch (e) {
      const nombre = e instanceof Error ? e.name : '';
      if (nombre === 'TimeoutError' || nombre === 'AbortError') {
        throw new ErrorDeepSeek(`Sin respuesta de DeepSeek tras ${this.#timeoutMs} ms (timeout).`);
      }
      throw new ErrorDeepSeek(
        `Fallo de red hacia DeepSeek: ${e instanceof Error ? e.message : String(e)}`,
      );
    }

    if (!res.ok) {
      const detalle = await res.text().catch(() => '');
      throw new ErrorDeepSeek(`DeepSeek respondió ${res.status}: ${detalle.slice(0, 200)}`);
    }

    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const contenido = data.choices?.[0]?.message?.content;
    if (!contenido) {
      throw new ErrorDeepSeek('DeepSeek no devolvió contenido en choices[0].message.content');
    }

    return { contenido, proveedor: this.nombre };
  }
}
