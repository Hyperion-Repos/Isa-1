/**
 * Contrato de consentimientos — el punto de integración entre el carril de
 * Experiencia (pantalla 5, centro de consentimiento) y el carril de Datos
 * (bóveda en Supabase). Blueprint pantalla 5: cada consentimiento se
 * versiona con fecha y versión de política, y se puede revocar.
 *
 * Regla de diseño: el historial es APPEND-ONLY. Revocar no borra el
 * registro de otorgamiento; añade uno de revocación. El historial completo
 * ES la auditoría.
 */

export const PERMISOS = [
  'chat',
  'cuestionarios',
  'notificaciones',
  'contacto_confianza',
  'microfono',
  'wearable',
  'investigacion',
] as const;
export type Permiso = (typeof PERMISOS)[number];

export interface RegistroConsentimiento {
  permiso: Permiso;
  estado: 'otorgado' | 'revocado';
  /** Versión de la política que la persona vio al decidir, p. ej. '2026-08-privacidad-v1'. */
  versionPolitica: string;
  /** ISO-8601. */
  fecha: string;
}

/**
 * La interfaz que Experiencia consume y Datos implementa.
 * `usuario` es SIEMPRE el wellbeing_user_id seudónimo — jamás el correo ni
 * el identificador institucional (acta §6).
 */
export interface AlmacenConsentimientos {
  otorgar(usuario: string, permiso: Permiso, versionPolitica: string): Promise<void>;
  revocar(usuario: string, permiso: Permiso): Promise<void>;
  /** Estado vigente: el último registro por permiso, solo los otorgados. */
  vigentes(usuario: string): Promise<RegistroConsentimiento[]>;
  /** Historial completo, más reciente primero. */
  historial(usuario: string): Promise<RegistroConsentimiento[]>;
}
