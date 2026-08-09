import { describe, expect, it } from 'vitest';
import { RECURSOS_BUCARAMANGA } from '../src/data/bucaramanga';
import { resolverAyuda } from '../src/resolver';
import type { RecursoTerritorial } from '../src/schema';

const AHORA = new Date('2026-08-09T12:00:00-05:00');
const BGA = 'CO-SAN-BGA';

describe('semilla de Bucaramanga', () => {
  it('valida contra el esquema y tiene el 123', () => {
    expect(RECURSOS_BUCARAMANGA.length).toBeGreaterThan(0);
    expect(RECURSOS_BUCARAMANGA.some((r) => r.id === 'co-123')).toBe(true);
  });

  it('solo 123 y 106 nacen publicados; el resto espera verificación (B3)', () => {
    const publicados = RECURSOS_BUCARAMANGA.filter((r) => r.estado === 'publicado').map(
      (r) => r.id,
    );
    expect(publicados.sort()).toEqual(['co-106', 'co-123']);
  });
});

describe('resolverAyuda — producción', () => {
  it('crisis emocional en Bucaramanga: 106 primero y nada sin verificar', () => {
    const r = resolverAyuda(RECURSOS_BUCARAMANGA, {
      territorio: BGA,
      categoria: 'crisis_emocional',
      ahora: AHORA,
    });
    expect(r.primarios[0]?.id).toBe('co-106');
    const todos = [...r.primarios, ...r.adicionales];
    expect(todos.every((x) => x.estado === 'publicado')).toBe(true);
    expect(todos.some((x) => x.id === 'bga-esperame-wa')).toBe(false);
  });

  it('el 123 aparece siempre, aunque la categoría no lo liste', () => {
    const r = resolverAyuda(RECURSOS_BUCARAMANGA, {
      territorio: BGA,
      categoria: 'crisis_emocional',
      ahora: AHORA,
    });
    expect([...r.primarios, ...r.adicionales].some((x) => x.id === 'co-123')).toBe(true);
  });

  it('peligro inmediato: 123 es el primer CTA', () => {
    const r = resolverAyuda(RECURSOS_BUCARAMANGA, {
      territorio: BGA,
      categoria: 'peligro_inmediato',
      ahora: AHORA,
    });
    expect(r.primarios[0]?.id).toBe('co-123');
  });

  it('territorio sin paquete local: solo nacionales y aviso de selector manual', () => {
    const r = resolverAyuda(RECURSOS_BUCARAMANGA, {
      territorio: 'CO-ANT-MEDELLIN',
      categoria: 'crisis_emocional',
      ahora: AHORA,
    });
    expect(r.avisos).toContain('territorio_sin_configurar_usa_selector_manual');
    const todos = [...r.primarios, ...r.adicionales];
    expect(todos.every((x) => x.jurisdiccion === 'nacional')).toBe(true);
    expect(todos.some((x) => x.id === 'co-123')).toBe(true);
  });
});

describe('resolverAyuda — vigencia y kill switch', () => {
  const base = RECURSOS_BUCARAMANGA.find((r) => r.id === 'co-106');
  if (!base) throw new Error('semilla sin co-106');

  it('un recurso vencido se oculta y cae al fallback (123 sigue)', () => {
    const vencido: RecursoTerritorial = { ...base, vence_en: '2026-01-01' };
    const registro = RECURSOS_BUCARAMANGA.map((r) => (r.id === 'co-106' ? vencido : r));
    const r = resolverAyuda(registro, {
      territorio: BGA,
      categoria: 'crisis_emocional',
      ahora: AHORA,
    });
    const todos = [...r.primarios, ...r.adicionales];
    expect(todos.some((x) => x.id === 'co-106')).toBe(false);
    expect(todos.some((x) => x.id === 'co-123')).toBe(true);
  });

  it('estado oculto (kill switch) gana incluso en modo desarrollo', () => {
    const oculto: RecursoTerritorial = { ...base, estado: 'oculto' };
    const registro = RECURSOS_BUCARAMANGA.map((r) => (r.id === 'co-106' ? oculto : r));
    const r = resolverAyuda(registro, {
      territorio: BGA,
      categoria: 'crisis_emocional',
      ahora: AHORA,
      modo: 'desarrollo',
    });
    expect([...r.primarios, ...r.adicionales].some((x) => x.id === 'co-106')).toBe(false);
  });

  it('si el propio 123 no está vigente, se registra como incidente de seguridad', () => {
    const registro = RECURSOS_BUCARAMANGA.map((r) =>
      r.id === 'co-123' ? { ...r, estado: 'oculto' as const } : r,
    );
    const r = resolverAyuda(registro, {
      territorio: BGA,
      categoria: 'peligro_inmediato',
      ahora: AHORA,
    });
    expect(r.avisos).toContain('sin_recurso_123_en_registro_incidente_de_seguridad');
  });
});

describe('resolverAyuda — modo desarrollo', () => {
  it('incluye sin_verificar con aviso visible', () => {
    const r = resolverAyuda(RECURSOS_BUCARAMANGA, {
      territorio: BGA,
      categoria: 'crisis_emocional',
      ahora: AHORA,
      modo: 'desarrollo',
    });
    const todos = [...r.primarios, ...r.adicionales];
    expect(todos.some((x) => x.id === 'bga-esperame-wa')).toBe(true);
    expect(r.avisos).toContain('incluye_recursos_sin_verificar_solo_desarrollo');
  });

  it('atención presencial en desarrollo lista los tres puntos semilla', () => {
    const r = resolverAyuda(RECURSOS_BUCARAMANGA, {
      territorio: BGA,
      categoria: 'atencion_presencial',
      ahora: AHORA,
      modo: 'desarrollo',
    });
    const ids = [...r.primarios, ...r.adicionales].map((x) => x.id);
    expect(ids).toContain('bga-sancamilo');
    expect(ids).toContain('bga-hus');
    expect(ids).toContain('bga-hln');
  });
});
