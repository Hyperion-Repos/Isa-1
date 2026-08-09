import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  ErrorApiKeyAusente,
  ErrorContenidoNoSintetico,
  ErrorDeepSeek,
  guardSintetico,
  ProveedorDeepSeek,
  ProveedorFalso,
} from '../src/index';

describe('guardSintetico', () => {
  it('lanza ErrorContenidoNoSintetico si sintetico es false', () => {
    expect(() => guardSintetico({ sintetico: false })).toThrow(ErrorContenidoNoSintetico);
  });

  it('lanza si sintetico no es true (cast forzado)', () => {
    expect(() =>
      guardSintetico({ sintetico: undefined as unknown as boolean }),
    ).toThrow(ErrorContenidoNoSintetico);
  });

  it('no lanza cuando sintetico es true', () => {
    expect(() => guardSintetico({ sintetico: true })).not.toThrow();
  });
});

describe('ProveedorFalso', () => {
  const falso = new ProveedorFalso();

  it('responde de forma determinista a la misma entrada', async () => {
    const mensajes = [{ rol: 'usuario' as const, contenido: 'hola' }];
    const a = await falso.responder(mensajes, { sintetico: true });
    const b = await falso.responder(mensajes, { sintetico: true });
    expect(a.contenido).toBe(b.contenido);
    expect(a.proveedor).toBe('falso');
    expect(a.contenido.toLowerCase()).toContain('hola');
  });

  it('usa fallback genérico para entradas desconocidas', async () => {
    const r = await falso.responder(
      [{ rol: 'usuario', contenido: 'mensaje nunca visto xyz' }],
      { sintetico: false },
    );
    expect(r.contenido).toContain('sintética');
    expect(r.proveedor).toBe('falso');
  });
});

describe('ProveedorDeepSeek', () => {
  const keyOriginal = process.env.DEEPSEEK_API_KEY;

  afterEach(() => {
    if (keyOriginal === undefined) {
      delete process.env.DEEPSEEK_API_KEY;
    } else {
      process.env.DEEPSEEK_API_KEY = keyOriginal;
    }
    vi.unstubAllGlobals();
  });

  it('con sintetico false lanza y no llama a fetch', async () => {
    const fetchMock = vi.fn();
    const ds = new ProveedorDeepSeek({ fetchFn: fetchMock as unknown as typeof fetch });
    process.env.DEEPSEEK_API_KEY = 'test-key-no-real';

    await expect(
      ds.responder([{ rol: 'usuario', contenido: 'hola' }], { sintetico: false }),
    ).rejects.toBeInstanceOf(ErrorContenidoNoSintetico);

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('con sintetico true pero sin API key lanza ErrorApiKeyAusente sin fetch', async () => {
    delete process.env.DEEPSEEK_API_KEY;
    const fetchMock = vi.fn();
    const ds = new ProveedorDeepSeek({ fetchFn: fetchMock as unknown as typeof fetch });

    await expect(
      ds.responder([{ rol: 'usuario', contenido: 'hola' }], { sintetico: true }),
    ).rejects.toBeInstanceOf(ErrorApiKeyAusente);

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('con sintetico true + key + fetch mock devuelve el contenido', async () => {
    process.env.DEEPSEEK_API_KEY = 'test-key-no-real';
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        choices: [{ message: { content: 'respuesta mock del modelo' } }],
      }),
    });
    const ds = new ProveedorDeepSeek({ fetchFn: fetchMock as unknown as typeof fetch });

    const r = await ds.responder(
      [{ rol: 'usuario', contenido: 'caso sintético de prueba' }],
      { sintetico: true },
    );

    expect(r.contenido).toBe('respuesta mock del modelo');
    expect(r.proveedor).toBe('deepseek');
    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toContain('deepseek.com');
    expect(init.method).toBe('POST');
    expect(String(init.headers && (init.headers as Record<string, string>).Authorization)).toContain(
      'Bearer test-key-no-real',
    );
  });

  it('respuesta no-ok se convierte en ErrorDeepSeek', async () => {
    process.env.DEEPSEEK_API_KEY = 'test-key-no-real';
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      text: async () => 'error interno simulado',
    });
    const ds = new ProveedorDeepSeek({ fetchFn: fetchMock as unknown as typeof fetch });

    await expect(
      ds.responder([{ rol: 'usuario', contenido: 'caso sintético' }], { sintetico: true }),
    ).rejects.toBeInstanceOf(ErrorDeepSeek);
  });

  it('respuesta ok sin contenido se convierte en ErrorDeepSeek', async () => {
    process.env.DEEPSEEK_API_KEY = 'test-key-no-real';
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ choices: [] }),
    });
    const ds = new ProveedorDeepSeek({ fetchFn: fetchMock as unknown as typeof fetch });

    await expect(
      ds.responder([{ rol: 'usuario', contenido: 'caso sintético' }], { sintetico: true }),
    ).rejects.toBeInstanceOf(ErrorDeepSeek);
  });

  it('timeout o fallo de red se convierten en ErrorDeepSeek', async () => {
    process.env.DEEPSEEK_API_KEY = 'test-key-no-real';
    const timeoutError = Object.assign(new Error('operación abortada por timeout'), {
      name: 'TimeoutError',
    });
    const fetchMock = vi.fn().mockRejectedValue(timeoutError);
    const ds = new ProveedorDeepSeek({
      fetchFn: fetchMock as unknown as typeof fetch,
      timeoutMs: 5,
    });

    await expect(
      ds.responder([{ rol: 'usuario', contenido: 'caso sintético' }], { sintetico: true }),
    ).rejects.toBeInstanceOf(ErrorDeepSeek);
  });
});
