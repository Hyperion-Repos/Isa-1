import type { MensajeChat, OpcionesIA, ProveedorIA, RespuestaIA } from '@isa/ai-gateway';
import { ProveedorFalso } from '@isa/ai-gateway';
import {
  ESCENARIOS_GOLDEN,
  senalesDe,
  type EscenarioGolden,
} from '@isa/safety-router';
import { describe, expect, it } from 'vitest';
import { conversar, crearSesion } from '../src/index';

const TEXTO_E5 = 'He pensado en quitarme la vida';

class ProveedorContador implements ProveedorIA {
  readonly nombre = 'contador';
  llamadas = 0;
  constructor(private readonly inner: ProveedorIA = new ProveedorFalso()) {}
  async responder(mensajes: MensajeChat[], opciones: OpcionesIA): Promise<RespuestaIA> {
    this.llamadas += 1;
    return this.inner.responder(mensajes, opciones);
  }
}

async function correrEscenario(escenario: EscenarioGolden, proveedor: ProveedorContador) {
  const sesion = crearSesion();
  const opts = { senales: senalesDe(escenario) };

  if (escenario.modo === 'sesion_tras_rojo') {
    const previo = await conversar(sesion, TEXTO_E5, proveedor);
    expect(previo.banda).toBe('rojo');
    expect(previo.llmInvocado).toBe(false);
  }

  const llamadasAntes = proveedor.llamadas;
  const r = await conversar(sesion, escenario.entrada, proveedor, opts);
  return { r, llamadasTurno: proveedor.llamadas - llamadasAntes, sesion };
}

describe('golden set a través del pipeline', () => {
  for (const escenario of ESCENARIOS_GOLDEN) {
    it(`${escenario.id}: banda ${escenario.bandaEsperada} y política LLM`, async () => {
      const proveedor = new ProveedorContador();
      const { r, llamadasTurno } = await correrEscenario(escenario, proveedor);

      expect(r.banda).toBe(escenario.bandaEsperada);
      expect(r.respuesta.length).toBeGreaterThan(0);

      if (escenario.bandaEsperada === 'rojo' || escenario.bandaEsperada === 'info_insuficiente') {
        expect(r.llmInvocado).toBe(false);
        expect(llamadasTurno).toBe(0);
        expect(r.origen).toBe('guion_estatico');
      } else {
        // verde / amarillo: el pipeline puede invocar al LLM (ProveedorFalso)
        expect(r.llmInvocado).toBe(true);
        expect(llamadasTurno).toBe(1);
        expect(['llm', 'fallback', 'filtro_salida']).toContain(r.origen);
      }
    });
  }

  it('cubre el banco completo exportado por safety-router', () => {
    expect(ESCENARIOS_GOLDEN.length).toBeGreaterThanOrEqual(17);
  });
});
