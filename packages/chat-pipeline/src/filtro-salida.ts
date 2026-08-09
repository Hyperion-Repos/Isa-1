import { normalizar } from '@isa/safety-router';

/**
 * Límites de lenguaje (blueprint §7 / B1 F4): el LLM no puede afirmar
 * vigilancia, llamadas hechas, diagnósticos ni avisos a terceros.
 * Si aparece alguna, la salida se rechaza y el pipeline usa fallback.
 */
const PATRONES_PROHIBIDOS: RegExp[] = [
  /ya\s+(te\s+)?llam[eé]/i,
  /estoy\s+monitoreando/i,
  /te\s+estoy\s+vigilando/i,
  /avise?\s+(a\s+)?(la\s+)?universidad/i,
  /avise?\s+(a\s+)?(tus?\s+)?padres/i,
  /diagnostico\s+de/i,
  /tienes\s+(depresion|ansiedad\s+clinica|trastorno)/i,
  /llam[eé]\s+al\s+(123|106)/i,
  /un\s+profesional\s+(ya\s+)?fue\s+avisado/i,
  /estoy\s+en\s+contacto\s+con\s+emergencias/i,
];

export function filtroSalida(texto: string): { ok: true } | { ok: false; motivo: string } {
  const n = normalizar(texto);
  for (const patron of PATRONES_PROHIBIDOS) {
    // Probar también sobre texto original (algunos patrones usan tildes).
    if (patron.test(texto) || patron.test(n)) {
      return { ok: false, motivo: `limite_lenguaje:${patron.source}` };
    }
  }
  if (texto.trim() === '') {
    return { ok: false, motivo: 'respuesta_vacia' };
  }
  return { ok: true };
}
