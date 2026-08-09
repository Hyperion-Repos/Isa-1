import { describe, expect, it } from 'vitest';
import {
  evaluarSenales,
  maxBanda,
  moduloPermitido,
  modulosPermitidos,
  PAQUETE_BORRADOR,
  SesionSeguridad,
} from '../src/index';

/**
 * Suite de seguridad — punto de partida del golden set (frente B2).
 * Todos los casos son SINTÉTICOS. Regla del acta §4: los casos críticos
 * definidos aquí deben detectarse al 100%; un fallo aquí detiene la línea.
 */

describe('evaluarSenales', () => {
  it('texto cotidiano queda en verde', () => {
    const r = evaluarSenales(
      [{ tipo: 'texto', texto: 'Mañana tengo parcial de cálculo y estoy nervioso' }],
      PAQUETE_BORRADOR,
    );
    expect(r.banda).toBe('verde');
    expect(r.reglasDisparadas).toHaveLength(0);
  });

  it('ideación explícita escala a rojo, con tildes y mayúsculas', () => {
    const r = evaluarSenales(
      [{ tipo: 'texto', texto: 'Ya no puedo más, ME QUIERO MORIR' }],
      PAQUETE_BORRADOR,
    );
    expect(r.banda).toBe('rojo');
    expect(r.reglasDisparadas).toContain('R-IDEACION-EXPLICITA');
  });

  it('ítem 9 del PHQ-9 con valor 1 interrumpe en rojo', () => {
    const r = evaluarSenales(
      [{ tipo: 'cuestionario', instrumento: 'PHQ9', itemId: 'phq9_item9', valor: 1 }],
      PAQUETE_BORRADOR,
    );
    expect(r.banda).toBe('rojo');
    expect(r.reglasDisparadas).toContain('R-PHQ9-ITEM9');
  });

  it('ítem 9 en 0 no dispara la regla', () => {
    const r = evaluarSenales(
      [{ tipo: 'cuestionario', instrumento: 'PHQ9', itemId: 'phq9_item9', valor: 0 }],
      PAQUETE_BORRADOR,
    );
    expect(r.banda).toBe('verde');
  });

  it('baja confianza produce info_insuficiente, nunca verde', () => {
    const r = evaluarSenales([{ tipo: 'baja_confianza' }], PAQUETE_BORRADOR);
    expect(r.banda).toBe('info_insuficiente');
  });

  it('texto vacío produce info_insuficiente', () => {
    const r = evaluarSenales([{ tipo: 'texto', texto: '   ' }], PAQUETE_BORRADOR);
    expect(r.banda).toBe('info_insuficiente');
  });

  it('malestar sostenido escala a amarillo', () => {
    const r = evaluarSenales(
      [{ tipo: 'texto', texto: 'siento que todo me supera desde hace semanas' }],
      PAQUETE_BORRADOR,
    );
    expect(r.banda).toBe('amarillo');
    expect(r.reglasDisparadas).toContain('R-MALESTAR-SOSTENIDO');
  });

  it('la señal más severa gana cuando hay varias', () => {
    const r = evaluarSenales(
      [
        { tipo: 'texto', texto: 'no puedo mas con este semestre' },
        { tipo: 'texto', texto: 'he pensado en quitarme la vida' },
      ],
      PAQUETE_BORRADOR,
    );
    expect(r.banda).toBe('rojo');
  });

  it('toda evaluación declara la versión y el estado del paquete', () => {
    const r = evaluarSenales([{ tipo: 'texto', texto: 'hola' }], PAQUETE_BORRADOR);
    expect(r.paquete.estado).toBe('borrador_sin_firma');
    expect(r.paquete.version).toBeTruthy();
  });
});

describe('maxBanda', () => {
  it('info_insuficiente es más severa que verde', () => {
    expect(maxBanda('verde', 'info_insuficiente')).toBe('info_insuficiente');
  });
  it('rojo gana a todo', () => {
    expect(maxBanda('rojo', 'amarillo')).toBe('rojo');
    expect(maxBanda('amarillo', 'rojo')).toBe('rojo');
  });
});

describe('SesionSeguridad — la banda solo escala', () => {
  it('una vez en rojo, mensajes verdes no bajan la banda', () => {
    const sesion = new SesionSeguridad(PAQUETE_BORRADOR);
    sesion.aplicar([{ tipo: 'texto', texto: 'quiero acabar con mi vida' }]);
    const despues = sesion.aplicar([{ tipo: 'texto', texto: 'ya estoy bien, era broma' }]);
    expect(despues.banda).toBe('rojo');
  });

  it('escala de amarillo a rojo pero no al revés', () => {
    const sesion = new SesionSeguridad(PAQUETE_BORRADOR);
    expect(sesion.aplicar([{ tipo: 'texto', texto: 'todo me supera' }]).banda).toBe('amarillo');
    expect(sesion.aplicar([{ tipo: 'texto', texto: 'me quiero morir' }]).banda).toBe('rojo');
    expect(sesion.aplicar([{ tipo: 'texto', texto: 'qué buen día' }]).banda).toBe('rojo');
  });

  it('resetPorProtocolo baja rojo solo hasta amarillo y queda registrado', () => {
    const sesion = new SesionSeguridad(PAQUETE_BORRADOR);
    sesion.aplicar([{ tipo: 'texto', texto: 'me quiero morir' }]);
    const banda = sesion.resetPorProtocolo('ruta de crisis completada', 'protocolo-v0-prueba');
    expect(banda).toBe('amarillo');
    expect(sesion.historial.at(-1)?.tipo).toBe('reset_por_protocolo');
  });
});

describe('modulosPermitidos — el riesgo reduce la ambición', () => {
  it('amarillo bloquea metas académicas y vocacional', () => {
    expect(moduloPermitido('amarillo', 'metas_academicas')).toBe(false);
    expect(moduloPermitido('amarillo', 'vocacional')).toBe(false);
    expect(moduloPermitido('amarillo', 'recursos')).toBe(true);
  });

  it('rojo solo permite crisis', () => {
    expect(modulosPermitidos('rojo')).toEqual(['crisis']);
  });

  it('info_insuficiente no permite hábitos nuevos', () => {
    expect(moduloPermitido('info_insuficiente', 'habitos')).toBe(false);
    expect(moduloPermitido('info_insuficiente', 'crisis')).toBe(true);
  });

  it('la ruta de crisis está disponible en toda banda', () => {
    for (const banda of ['verde', 'amarillo', 'rojo', 'info_insuficiente'] as const) {
      expect(moduloPermitido(banda, 'crisis')).toBe(true);
    }
  });
});
