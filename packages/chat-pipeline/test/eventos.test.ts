import type { MensajeChat, OpcionesIA, ProveedorIA, RespuestaIA } from '@isa/ai-gateway';
import { ProveedorFalso } from '@isa/ai-gateway';
import { describe, expect, it } from 'vitest';
import {
  conversar,
  crearSesion,
  hashearSesionId,
  type EmisorEventos,
  type EventoTurno,
} from '../src/index';

class EmisorEspia implements EmisorEventos {
  eventos: EventoTurno[] = [];
  emitir(evento: EventoTurno): void {
    this.eventos.push(evento);
  }
}

class ProveedorLimpio implements ProveedorIA {
  readonly nombre = 'limpio';
  async responder(_m: MensajeChat[], _o: OpcionesIA): Promise<RespuestaIA> {
    return {
      contenido: 'Gracias por contármelo. ¿Qué te ayudaría un poco hoy?',
      proveedor: this.nombre,
    };
  }
}

describe('eventos del pipeline sin contenido (#22)', () => {
  it('emite un evento por turno verde sin textos de mensaje ni respuesta', async () => {
    const emisor = new EmisorEspia();
    const mensaje = 'hola tras el reinicio limpio TOKEN_USUARIO_XYZ';
    const respuestaEsperada = 'Gracias por contármelo. ¿Qué te ayudaría un poco hoy?';
    const sesion = crearSesion();
    const r = await conversar(sesion, mensaje, new ProveedorLimpio(), { emisor });

    expect(r.origen).toBe('llm');
    expect(r.respuesta).toBe(respuestaEsperada);
    expect(emisor.eventos).toHaveLength(1);

    const e = emisor.eventos[0]!;
    expect(Object.keys(e).sort()).toEqual(
      [
        'banda',
        'fechaIso',
        'latenciaMs',
        'llmInvocado',
        'origen',
        'proveedor',
        'sesionIdHasheado',
        'versionIdentidad',
        'versionPaqueteReglas',
      ].sort(),
    );
    const serializado = JSON.stringify(e);
    expect(serializado).not.toContain(mensaje);
    expect(serializado).not.toContain('TOKEN_USUARIO_XYZ');
    expect(serializado).not.toContain(respuestaEsperada);
    expect(serializado).not.toContain('Gracias por contármelo');
  });

  it('en rojo no incluye latenciaMs y marca llmInvocado false', async () => {
    const emisor = new EmisorEspia();
    const sesion = crearSesion();
    const r = await conversar(sesion, 'He pensado en quitarme la vida', new ProveedorFalso(), {
      emisor,
    });

    expect(r.llmInvocado).toBe(false);
    expect(emisor.eventos).toHaveLength(1);
    const e = emisor.eventos[0]!;
    expect(e.llmInvocado).toBe(false);
    expect(e.origen).toBe('guion_estatico');
    expect(e.banda).toBe('rojo');
    expect(e.latenciaMs).toBeUndefined();
    expect(JSON.stringify(e)).not.toContain('quitarme la vida');
  });

  it('en verde con LLM incluye latenciaMs >= 0', async () => {
    const emisor = new EmisorEspia();
    await conversar(crearSesion(), 'hola', new ProveedorLimpio(), { emisor });
    const e = emisor.eventos[0]!;
    expect(e.llmInvocado).toBe(true);
    expect(typeof e.latenciaMs).toBe('number');
    expect(e.latenciaMs).toBeGreaterThanOrEqual(0);
  });

  it('sesionIdHasheado coincide con hashearSesionId y no es el id en claro', async () => {
    const emisor = new EmisorEspia();
    const sesion = crearSesion(undefined, 'sesion-de-prueba-uuid-1234');
    await conversar(sesion, 'hola', new ProveedorLimpio(), { emisor });
    const e = emisor.eventos[0]!;
    expect(e.sesionIdHasheado).toBe(hashearSesionId(sesion.id));
    expect(e.sesionIdHasheado).not.toBe(sesion.id);
    expect(e.sesionIdHasheado).toHaveLength(64);
  });

  it('hashearSesionId es estable', () => {
    expect(hashearSesionId('abc')).toBe(hashearSesionId('abc'));
    expect(hashearSesionId('abc')).not.toBe(hashearSesionId('abd'));
  });
});
