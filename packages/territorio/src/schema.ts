import { z } from 'zod';

/**
 * Esquema del registro territorial de ayuda (blueprint §9, «Resolver de
 * ayuda local»). Cada recurso lleva fuente, verificación, vencimiento,
 * dueño y fallback. Un LLM jamás elige teléfonos: este registro es la
 * única fuente de recursos de ayuda.
 */

export const CategoriaNecesidad = z.enum([
  'peligro_inmediato',
  'crisis_emocional',
  'violencia_genero_familiar',
  'menores',
  'delito',
  'incendio',
  'atencion_presencial',
]);
export type CategoriaNecesidad = z.infer<typeof CategoriaNecesidad>;

export const EstadoRecurso = z.enum([
  /** Cargado desde fuentes, pendiente de confirmación operativa (B3). */
  'sin_verificar',
  /** Verificado y firmado por el responsable local; visible en producción. */
  'publicado',
  /** Kill switch: oculto de inmediato en todas las superficies. */
  'oculto',
]);
export type EstadoRecurso = z.infer<typeof EstadoRecurso>;

export const RecursoTerritorial = z.object({
  id: z.string().min(1),
  nombre: z.string().min(1),
  jurisdiccion: z.enum(['nacional', 'departamental', 'municipal', 'campus']),
  /** 'CO' | 'CO-SAN' | 'CO-SAN-BGA' | id de campus. */
  territorio: z.string().min(1),
  categorias: z.array(CategoriaNecesidad).min(1),
  canal: z.enum(['telefono', 'whatsapp', 'web', 'presencial']),
  /** Deep link que la PERSONA inicia con un toque: tel:, https://wa.me/, maps. */
  accion: z.string().min(1),
  /** Aclaración obligatoria cuando el nombre puede confundir (p. ej. Espérame ≠ 106). */
  etiqueta_precision: z.string().nullable(),
  horario_declarado: z.string().nullable(),
  elegibilidad: z.string().nullable(),
  place_id: z.string().nullable(),
  coordenadas: z.object({ lat: z.number(), lng: z.number() }).nullable(),
  fuente_url: z.string().url().nullable(),
  /** ISO-8601. null = nunca verificado operativamente. */
  verificado_en: z.string().nullable(),
  /** ISO-8601. Vencido ⇒ el recurso se oculta y cae al fallback. */
  vence_en: z.string().nullable(),
  dueno_operativo: z.string().nullable(),
  revisor_clinico: z.string().nullable(),
  fallback_id: z.string().nullable(),
  estado: EstadoRecurso,
});
export type RecursoTerritorial = z.infer<typeof RecursoTerritorial>;

export const RegistroTerritorial = z.array(RecursoTerritorial).superRefine((recursos, ctx) => {
  const ids = new Set<string>();
  for (const r of recursos) {
    if (ids.has(r.id)) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: `id duplicado: ${r.id}` });
    }
    ids.add(r.id);
  }
  for (const r of recursos) {
    if (r.fallback_id !== null && !ids.has(r.fallback_id)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `fallback_id inexistente: ${r.fallback_id} (en ${r.id})`,
      });
    }
  }
});
