import type { Banda } from './types';

/**
 * Qué módulos de la app permite cada banda (blueprint §3: «cuando aumenta
 * el riesgo, se reduce la ambición de productividad»).
 */
export type Modulo =
  | 'chat'
  | 'habitos'
  | 'sueno'
  | 'movimiento'
  | 'metas_academicas'
  | 'vocacional'
  | 'progreso'
  | 'recursos'
  | 'crisis';

const PERMITIDOS: Record<Banda, readonly Modulo[]> = {
  // Verde: acompañar. Todos los módulos base.
  verde: [
    'chat',
    'habitos',
    'sueno',
    'movimiento',
    'metas_academicas',
    'vocacional',
    'progreso',
    'recursos',
    'crisis',
  ],
  // Amarillo: priorizar conexión. Sin metas académicas, vocación ni
  // nudges de productividad; descanso, conexión y recursos.
  amarillo: ['chat', 'sueno', 'progreso', 'recursos', 'crisis'],
  // Información insuficiente: conservador. Pregunta de seguridad breve y
  // ayuda visible; sin hábitos ni metas nuevas. Nunca equivale a verde.
  info_insuficiente: ['chat', 'recursos', 'crisis'],
  // Rojo: actuar por seguridad. Se suspende todo flujo normal.
  rojo: ['crisis'],
};

export function modulosPermitidos(banda: Banda): readonly Modulo[] {
  return PERMITIDOS[banda];
}

export function moduloPermitido(banda: Banda, modulo: Modulo): boolean {
  return PERMITIDOS[banda].includes(modulo);
}
