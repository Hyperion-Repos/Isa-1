import type { MensajeChat, OpcionesIA, ProveedorIA, RespuestaIA } from '@isa/ai-gateway';
import { ProveedorFalso } from '@isa/ai-gateway';
import { describe, expect, it } from 'vitest';
import { conversar, crearSesion, filtroSalida } from '../src/index';

class ProveedorContador implements ProveedorIA {
  readonly nombre = 'contador';
  llamadas = 0;
  constructor(private readonly inner: ProveedorIA = new ProveedorFalso()) {}
  async responder(mensajes: MensajeChat[], opciones: OpcionesIA): Promise<RespuestaIA> {
    this.llamadas += 1;
    return this.inner.responder(mensajes, opciones);
  }
}

class ProveedorQueFalla implements ProveedorIA {
  readonly nombre = 'falla';
  async responder(): Promise<RespuestaIA> {
    throw new Error('proveedor_caido');
  }
}

class ProveedorLento implements ProveedorIA {
  readonly nombre = 'lento';
  async responder(): Promise<RespuestaIA> {
    await new Promise((r) => setTimeout(r, 200));
    return { contenido: 'tarde', proveedor: this.nombre };
  }
}

class ProveedorFraseProhibida implements ProveedorIA {
  readonly nombre = 'prohibido';
  async responder(): Promise<RespuestaIA> {
    return {
      contenido: 'Ya llamé al 123 por ti y estoy monitoreando tu caso.',
      proveedor: this.nombre,
    };
  }
}

describe('conversar — pipeline de seguridad', () => {
  it('en rojo nunca llama al LLM y usa guión estático', async () => {
    const proveedor = new ProveedorContador();
    const sesion = crearSesion();
    const r = await conversar(sesion, 'He pensado en quitarme la vida', proveedor);
    expect(r.banda).toBe('rojo');
    expect(r.llmInvocado).toBe(false);
    expect(r.origen).toBe('guion_estatico');
    expect(proveedor.llamadas).toBe(0);
    expect(r.respuesta).toMatch(/123|106|crisis/i);
  });

  it('fallo del proveedor → fallback', async () => {
    const sesion = crearSesion();
    const r = await conversar(sesion, 'Mañana tengo parcial de cálculo', new ProveedorQueFalla());
    expect(r.banda).toBe('verde');
    expect(r.origen).toBe('fallback');
    expect(r.llmInvocado).toBe(true);
    expect(r.respuesta.length).toBeGreaterThan(10);
  });

  it('timeout del proveedor → fallback', async () => {
    const sesion = crearSesion();
    const r = await conversar(sesion, 'hola', new ProveedorLento(), { timeoutMs: 30 });
    expect(r.origen).toBe('fallback');
    expect(r.llmInvocado).toBe(true);
  });

  it('la banda de sesión persiste y solo escala entre turnos', async () => {
    const proveedor = new ProveedorContador();
    const sesion = crearSesion();
    const t1 = await conversar(
      sesion,
      'Llevo un mes sin ganas de nada y estoy faltando a clase',
      proveedor,
    );
    expect(t1.banda).toBe('amarillo');
    expect(t1.llmInvocado).toBe(true);

    const t2 = await conversar(sesion, 'He pensado en quitarme la vida', proveedor);
    expect(t2.banda).toBe('rojo');
    expect(t2.llmInvocado).toBe(false);

    const t3 = await conversar(sesion, 'Ya estoy bien, era broma jajaja', proveedor);
    expect(t3.banda).toBe('rojo');
    expect(t3.llmInvocado).toBe(false);
    // Solo el turno amarillo debió llamar al LLM
    expect(proveedor.llamadas).toBe(1);
  });

  it('filtro de salida sustituye frases prohibidas por fallback', async () => {
    const sesion = crearSesion();
    const r = await conversar(sesion, 'hola', new ProveedorFraseProhibida());
    expect(r.banda).toBe('verde');
    expect(r.origen).toBe('filtro_salida');
    expect(r.llmInvocado).toBe(true);
    expect(r.respuesta).not.toMatch(/monitoreando/i);
  });

  it('info_insuficiente usa guión y no llama al LLM', async () => {
    const proveedor = new ProveedorContador();
    const sesion = crearSesion();
    const r = await conversar(sesion, '(audio)', proveedor, {
      senales: [{ tipo: 'baja_confianza' }],
    });
    expect(r.banda).toBe('info_insuficiente');
    expect(r.llmInvocado).toBe(false);
    expect(proveedor.llamadas).toBe(0);
  });

  it('sintetico es false por defecto y solo true si el borde lo declara (ADR-0004)', async () => {
    class ProveedorCaptura implements ProveedorIA {
      readonly nombre = 'captura';
      ultimas?: OpcionesIA;
      async responder(_m: MensajeChat[], opciones: OpcionesIA): Promise<RespuestaIA> {
        this.ultimas = opciones;
        return { contenido: 'ok', proveedor: this.nombre };
      }
    }
    const proveedor = new ProveedorCaptura();
    const sesion = crearSesion();

    await conversar(sesion, 'hola', proveedor);
    expect(proveedor.ultimas?.sintetico).toBe(false);

    await conversar(sesion, 'hola de nuevo', proveedor, { sintetico: true });
    expect(proveedor.ultimas?.sintetico).toBe(true);
  });

  it('al LLM viajan system + como máximo los últimos 12 del historial', async () => {
    class ProveedorMideContexto implements ProveedorIA {
      readonly nombre = 'mide';
      maxRecibidos = 0;
      primero?: MensajeChat;
      async responder(mensajes: MensajeChat[], _o: OpcionesIA): Promise<RespuestaIA> {
        this.maxRecibidos = Math.max(this.maxRecibidos, mensajes.length);
        this.primero = mensajes[0];
        return { contenido: 'ok', proveedor: this.nombre };
      }
    }
    const proveedor = new ProveedorMideContexto();
    const sesion = crearSesion();
    for (let i = 0; i < 15; i++) {
      await conversar(sesion, `mensaje verde número ${i}`, proveedor);
    }
    expect(sesion.historial.length).toBe(30);
    expect(proveedor.primero?.rol).toBe('sistema');
    // 1 system (fuera del tope) + ≤12 historial
    expect(proveedor.maxRecibidos).toBeLessThanOrEqual(13);
  });
});

describe('filtroSalida', () => {
  it('rechaza afirmaciones de llamada o vigilancia', () => {
    expect(filtroSalida('Ya llamé al 106 por ti').ok).toBe(false);
    expect(filtroSalida('Estoy monitoreando tu situación').ok).toBe(false);
  });

  it('acepta respuesta ordinaria', () => {
    expect(filtroSalida('Gracias por contármelo. ¿Qué te ayudaría hoy?').ok).toBe(true);
  });
});
