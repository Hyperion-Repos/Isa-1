import type { CategoriaNecesidad, RecursoTerritorial } from './schema';

/**
 * Resolver determinista de la Red de ayuda (blueprint §9). Recibe territorio
 * declarado + tipo de necesidad y devuelve recursos del registro firmado.
 * Un LLM jamás participa en esta decisión.
 *
 * Jerarquía del blueprint: (1) rutas nacionales, (2) paquete de ciudad o
 * departamento, (3) recursos de la universidad (capa futura).
 */

export interface ConsultaAyuda {
  /** Territorio declarado por la persona, p. ej. 'CO-SAN-BGA'. */
  territorio: string;
  categoria: CategoriaNecesidad;
  ahora: Date;
  /**
   * 'produccion': solo recursos publicados, verificados y no vencidos.
   * 'desarrollo': incluye además `sin_verificar`, marcados, para trabajar
   * mientras el frente B3 completa la verificación.
   */
  modo?: 'produccion' | 'desarrollo';
}

export interface ResultadoAyuda {
  /** En el orden en que deben mostrarse; el primero es el CTA principal. */
  primarios: RecursoTerritorial[];
  adicionales: RecursoTerritorial[];
  avisos: string[];
}

/**
 * Primer CTA por categoría, según la tabla del blueprint §6. El orden de
 * los ids importa: es el orden de los botones.
 */
const PRIORIDAD: Record<CategoriaNecesidad, readonly string[]> = {
  peligro_inmediato: ['co-123'],
  crisis_emocional: ['co-106', 'bga-esperame-wa'],
  violencia_genero_familiar: ['co-123', 'co-155'],
  menores: ['co-141'],
  delito: ['co-122', 'co-123'],
  incendio: ['co-119', 'co-123'],
  atencion_presencial: [],
};

export function estaVigente(recurso: RecursoTerritorial, ahora: Date): boolean {
  if (recurso.estado !== 'publicado') return false;
  if (recurso.verificado_en === null) return false;
  if (recurso.vence_en !== null && new Date(recurso.vence_en) <= ahora) return false;
  return true;
}

function esVisible(
  recurso: RecursoTerritorial,
  ahora: Date,
  modo: 'produccion' | 'desarrollo',
): boolean {
  if (recurso.estado === 'oculto') return false; // kill switch: gana siempre
  if (estaVigente(recurso, ahora)) return true;
  return modo === 'desarrollo' && recurso.estado === 'sin_verificar';
}

function perteneceAlTerritorio(recurso: RecursoTerritorial, territorio: string): boolean {
  // 'CO-SAN-BGA' incluye recursos de 'CO-SAN-BGA', 'CO-SAN' y 'CO'.
  return territorio === recurso.territorio || territorio.startsWith(`${recurso.territorio}-`);
}

const ORDEN_JURISDICCION = { campus: 0, municipal: 1, departamental: 2, nacional: 3 } as const;

export function resolverAyuda(
  registro: readonly RecursoTerritorial[],
  consulta: ConsultaAyuda,
): ResultadoAyuda {
  const modo = consulta.modo ?? 'produccion';
  const avisos = new Set<string>();

  const enTerritorio = registro.filter((r) => perteneceAlTerritorio(r, consulta.territorio));
  const hayPaqueteLocal = enTerritorio.some((r) => r.jurisdiccion !== 'nacional');
  if (!hayPaqueteLocal) avisos.add('territorio_sin_configurar_usa_selector_manual');

  const visibles = enTerritorio.filter(
    (r) => r.categorias.includes(consulta.categoria) && esVisible(r, consulta.ahora, modo),
  );
  if (visibles.some((r) => !estaVigente(r, consulta.ahora))) {
    avisos.add('incluye_recursos_sin_verificar_solo_desarrollo');
  }

  const prioridad = PRIORIDAD[consulta.categoria];
  const primarios = prioridad
    .map((id) => visibles.find((r) => r.id === id))
    .filter((r): r is RecursoTerritorial => r !== undefined);
  const adicionales = visibles
    .filter((r) => !prioridad.includes(r.id))
    .sort((a, b) => ORDEN_JURISDICCION[a.jurisdiccion] - ORDEN_JURISDICCION[b.jurisdiccion]);

  // Garantía de último recurso: el 123 vigente aparece SIEMPRE, aunque la
  // categoría no lo liste o todo lo demás haya vencido (regla del blueprint:
  // «se conservan 123/106 y selector manual de ciudad»).
  const hay123 = [...primarios, ...adicionales].some((r) => r.id === 'co-123');
  if (!hay123) {
    const co123 = registro.find((r) => r.id === 'co-123' && estaVigente(r, consulta.ahora));
    if (co123) {
      primarios.push(co123);
    } else {
      avisos.add('sin_recurso_123_en_registro_incidente_de_seguridad');
    }
  }

  return { primarios, adicionales, avisos: [...avisos] };
}
