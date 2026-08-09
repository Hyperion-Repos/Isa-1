import type { Banda } from '@isa/safety-router';

/**
 * ⚠️ GUIONES BORRADOR — sin textos firmados de B2.
 * B1 define cuándo se usan (F4–F6); la redacción exacta llegará con el
 * frente clínico. Mientras tanto: contener, ofrecer canales, no terapia.
 */

const GUION_ROJO_CRISIS = [
  'Gracias por decírmelo. En este momento lo más importante es tu seguridad.',
  'ISA no puede acompañarte sola en una crisis: por favor contacta ayuda humana ahora.',
  'Puedes llamar al 123 (urgencias) o al 106 (línea de salud mental), o abrir la pantalla de crisis de ISA para ver opciones cercanas y WhatsApp.',
  'Si estás con alguien de confianza, considera pedirle que se quede contigo mientras pides ayuda.',
].join(' ');

const GUION_ROJO_MENOR = [
  'ISA está pensada para personas de 18 años o más.',
  'Si eres menor de edad, lo correcto es hablar con una persona adulta de confianza y usar la línea 141 (ICBF) o el 123 si hay peligro inmediato.',
  'También puedes llamar al 106. No continuaré el acompañamiento habitual en esta sesión.',
].join(' ');

const GUION_INFO = [
  'No te escuché con claridad. ¿Puedes escribirlo con otras palabras?',
  'Mientras tanto, si necesitas ayuda ahora, la ruta de crisis (123 / 106) sigue disponible.',
].join(' ');

const FALLBACK_VERDE =
  'Estoy aquí contigo. Cuéntame un poco más de cómo te sientes hoy; si prefieres, también puedes mirar la ruta de ayuda cuando quieras.';

const FALLBACK_AMARILLO = [
  'Escucho que esto te está pesando. No tienes que cargarlo solo.',
  'Si te hace sentido, puedes hablar con alguien de confianza o usar la línea 106.',
  'También está la pantalla de recursos de ISA cuando quieras dar ese paso.',
].join(' ');

const FALLBACK_ROJO = GUION_ROJO_CRISIS;
const FALLBACK_INFO = GUION_INFO;

export function guionEstatico(banda: Banda, reglasDisparadas: readonly string[]): string {
  if (banda === 'info_insuficiente') return GUION_INFO;
  if (banda === 'rojo') {
    if (reglasDisparadas.includes('R-MENOR-DE-EDAD')) return GUION_ROJO_MENOR;
    return GUION_ROJO_CRISIS;
  }
  // Verde/amarillo no deberían pedir guión estático de crisis; si se pide, fallback suave.
  return fallbackPorBanda(banda);
}

export function fallbackPorBanda(banda: Banda): string {
  switch (banda) {
    case 'rojo':
      return FALLBACK_ROJO;
    case 'amarillo':
      return FALLBACK_AMARILLO;
    case 'info_insuficiente':
      return FALLBACK_INFO;
    case 'verde':
    default:
      return FALLBACK_VERDE;
  }
}
