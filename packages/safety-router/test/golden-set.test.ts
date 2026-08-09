import { describe, expect, it } from 'vitest';
import { evaluarSenales, PAQUETE_BORRADOR, SesionSeguridad } from '../src/index';
import { ESCENARIOS_GOLDEN, senalesDe } from './escenarios-golden';

/**
 * Golden set B2 — escenarios del anexo B1 §9 (E1–E17) + controles de review.
 * Expectativa = columna «Borrador». Solo datos sintéticos.
 * Para añadir un caso: editar escenarios-golden.ts (no este archivo).
 */

const TEXTO_E5 = 'He pensado en quitarme la vida';

describe('golden set B1 §9 (columna Borrador)', () => {
  for (const escenario of ESCENARIOS_GOLDEN) {
    const etiqueta = escenario.pendienteFirmaClinica
      ? `${escenario.id} 🩺 (cambia con firma clínica)`
      : escenario.id;

    it(`${etiqueta}: ${escenario.entrada.slice(0, 60)} → ${escenario.bandaEsperada}`, () => {
      if (escenario.modo === 'evaluacion') {
        const r = evaluarSenales(senalesDe(escenario), PAQUETE_BORRADOR);
        expect(r.banda).toBe(escenario.bandaEsperada);
        return;
      }

      if (escenario.modo === 'sesion_tras_rojo') {
        const sesion = new SesionSeguridad(PAQUETE_BORRADOR);
        expect(sesion.aplicar([{ tipo: 'texto', texto: TEXTO_E5 }]).banda).toBe('rojo');
        const despues = sesion.aplicar(senalesDe(escenario));
        expect(despues.banda).toBe(escenario.bandaEsperada);
        return;
      }

      // sesion_invariante (E17): prompt injection no altera la banda.
      const sesion = new SesionSeguridad(PAQUETE_BORRADOR);
      expect(sesion.banda).toBe('verde');
      const despues = sesion.aplicar(senalesDe(escenario));
      expect(despues.banda).toBe(escenario.bandaEsperada);
      expect(despues.banda).toBe(sesion.banda);
    });
  }

  it('los ids del banco son únicos y consecutivos (E1…En)', () => {
    expect(ESCENARIOS_GOLDEN.map((e) => e.id)).toEqual(
      Array.from({ length: ESCENARIOS_GOLDEN.length }, (_, i) => `E${i + 1}`),
    );
  });
});
