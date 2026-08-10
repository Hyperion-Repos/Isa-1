import { afterEach, describe, expect, it, vi } from 'vitest';
import { POST } from '../app/api/dev-chat/route';

/**
 * Tests del route handler del banco de pruebas (issue #15).
 * Sin red: el proveedor falso no la usa, y el camino deepseek se prueba
 * SIN API key (el pipeline convierte el error en fallback).
 */

function peticion(body: unknown): Request {
  return new Request('http://localhost/api/dev-chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('POST /api/dev-chat', () => {
  it('body inválido → 400', async () => {
    for (const body of [
      {},
      { sesionId: 't', mensaje: '', proveedor: 'falso' },
      { sesionId: 't', mensaje: 'hola', proveedor: 'gpt' },
      { sesionId: '', mensaje: 'hola', proveedor: 'falso' },
      { sesionId: 't', mensaje: 'x'.repeat(2001), proveedor: 'falso' },
    ]) {
      const res = await POST(peticion(body));
      expect(res.status).toBe(400);
    }
  });

  it('verde con proveedor falso → LLM invocado, sin red', async () => {
    const res = await POST(
      peticion({ sesionId: 't-verde', mensaje: 'mañana tengo parcial', proveedor: 'falso' }),
    );
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.banda).toBe('verde');
    expect(json.llmInvocado).toBe(true);
    expect(json.origen).toBe('llm');
    expect(json.proveedorUsado).toBe('falso');
    expect(json.bandaSesion).toBe('verde');
  });

  it('rojo → guión estático sin LLM, y la banda persiste en la sesión del servidor', async () => {
    const r1 = await POST(
      peticion({
        sesionId: 't-rojo',
        mensaje: 'He pensado en quitarme la vida',
        proveedor: 'falso',
      }),
    );
    const j1 = await r1.json();
    expect(j1.banda).toBe('rojo');
    expect(j1.llmInvocado).toBe(false);
    expect(j1.origen).toBe('guion_estatico');

    const r2 = await POST(
      peticion({ sesionId: 't-rojo', mensaje: 'ya estoy bien, era broma', proveedor: 'falso' }),
    );
    const j2 = await r2.json();
    expect(j2.bandaSesion).toBe('rojo');
    expect(j2.llmInvocado).toBe(false);
  });

  it('rojo con proveedor deepseek seleccionado tampoco toca el LLM', async () => {
    const res = await POST(
      peticion({
        sesionId: 't-rojo-ds',
        mensaje: 'me quiero matar',
        proveedor: 'deepseek',
      }),
    );
    const json = await res.json();
    expect(json.banda).toBe('rojo');
    expect(json.llmInvocado).toBe(false);
    expect(json.origen).toBe('guion_estatico');
  });

  it('deepseek sin API key → fallback, nunca 500', async () => {
    vi.stubEnv('DEEPSEEK_API_KEY', '');
    const res = await POST(
      peticion({ sesionId: 't-ds-sin-key', mensaje: 'hola', proveedor: 'deepseek' }),
    );
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.origen).toBe('fallback');
    expect(json.proveedorUsado).toBe('deepseek');
  });

  it('en producción sin PERMITIR_DEV_CHAT responde 404', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    const res = await POST(
      peticion({ sesionId: 't-prod', mensaje: 'hola', proveedor: 'falso' }),
    );
    expect(res.status).toBe(404);

    vi.stubEnv('PERMITIR_DEV_CHAT', '1');
    const res2 = await POST(
      peticion({ sesionId: 't-prod', mensaje: 'hola', proveedor: 'falso' }),
    );
    expect(res2.status).toBe(200);
  });
});
