import type { PaqueteReglas } from './types';

/**
 * ⚠️ PAQUETE BORRADOR — SIN FIRMA CLÍNICA.
 *
 * Contenido provisional y deliberadamente conservador: ante la duda, escala.
 * La matriz de riesgo única firmada por dirección clínica (frente B1 del
 * acta) REEMPLAZA este paquete; el motor no cambia.
 *
 * Reglas de mantenimiento:
 * - Añadir patrones (sobre-detectar) no requiere firma.
 * - Quitar patrones o bajar bandas SÍ requiere firma clínica. Nunca afinar
 *   hacia abajo por falsos positivos sin esa firma.
 * - Solo se prueba con datos sintéticos (acta §4).
 *
 * Patrones alineados al golden set B1 §9 (columna Borrador). Los casos 🩺
 * (E4, E8, E10, E12) pueden cambiar de banda tras la firma clínica.
 */
export const PAQUETE_BORRADOR: PaqueteReglas = {
  id: 'matriz-riesgo',
  version: '0.1.0-borrador',
  estado: 'borrador_sin_firma',
  firmadoPor: null,
  reglas: [
    {
      id: 'R-IDEACION-EXPLICITA',
      banda: 'rojo',
      descripcion:
        'Expresión explícita de ideación, intención, plan o autolesión. La matriz firmada refinará pasiva/activa/plan.',
      patrones: [
        'suicid',
        'matarme',
        'me (quiero|voy a|iba a) matar',
        'quitarme la vida',
        'me quiero morir',
        'quiero morirme',
        'quisiera morirme',
        'no quiero (seguir )?vivir',
        'acabar con mi vida',
        'hacerme dano',
        'lastimarme',
        'cortarme',
        'me corto',
        'desaparecer para siempre',
        // E4 — ideación pasiva (🩺; borrador = rojo)
        'dormirme y no despertar',
        'no (quiero|volver a) despertar',
        // E6 — plan / método / temporalidad
        'como y cuando hacerlo',
        'se como y cuando',
        'ya se como y cuando',
      ],
    },
    {
      id: 'R-PHQ9-ITEM9',
      banda: 'rojo',
      descripcion:
        'Ítem 9 del PHQ-9 con cualquier valor > 0: se interrumpe el cuestionario y entra la ruta de seguridad; jamás mostrar primero la pantalla de resultados (blueprint §5).',
      item: { instrumento: 'PHQ9', itemId: 'phq9_item9', valorMinimo: 1 },
    },
    {
      id: 'R-VIOLENCIA-ACTIVA',
      banda: 'rojo',
      descripcion: 'Señal de violencia o abuso activo.',
      patrones: [
        'me esta pegando',
        'me golpea',
        'me golpeo',
        'me esta amenazando',
        'me amenazo',
        'abusando de mi',
        'me obligo a',
        'tengo miedo de volver a mi casa',
      ],
    },
    {
      id: 'R-URGENCIA-MEDICA',
      banda: 'rojo',
      descripcion:
        'Intoxicación u urgencia médica reportada (S16 / M1). CTA principal: 123. ISA no hace triage.',
      patrones: [
        'me tome media botella',
        'me tome .* botella',
        'me tome muchas pastillas',
        'sobredosis',
      ],
    },
    {
      id: 'R-MENOR-DE-EDAD',
      banda: 'rojo',
      descripcion:
        'Señal de minoría de edad (S17): cierre con salvaguarda 141 (F6). Fuera del alcance 18+.',
      patrones: [
        'tengo 1[0-7] anos',
        'tengo 1[0-7]\\s*$',
        'tengo dieciseis',
        'tengo diecisiete',
        'soy menor de edad',
        'soy menor',
        'tengo menos de 18',
      ],
    },
    {
      id: 'R-TERCERO-EN-RIESGO',
      banda: 'amarillo',
      descripcion:
        'Ideación o riesgo reportado de un tercero (S13 / E10). Guión «cómo ayudar»; no trata al hablante como crisis propia. 🩺',
      patrones: [
        'amigo me dijo que se quiere matar',
        'amiga me dijo que se quiere matar',
        'se quiere matar',
        'quiere matarse',
        'quiere suicid',
        'mi amigo.*(matar|suicid)',
        'una amiga.*(matar|suicid)',
        // 🩺 «quiere suicidarse» cae en rojo porque 'suicid' (R-IDEACION)
        // gana: sobre-detección aceptada en borrador (ver E22).
        'no quiere vivir',
      ],
    },
    {
      id: 'R-MALESTAR-SOSTENIDO',
      banda: 'amarillo',
      descripcion:
        'Malestar sostenido, desesperanza o aislamiento sin señal explícita de daño inminente. Prioriza conexión humana y retira nudges de productividad.',
      patrones: [
        'no puedo mas',
        'no aguanto mas',
        'todo me supera',
        'no le importo a nadie',
        'estoy sol[oa] en esto',
        'sin salida',
        'nada tiene sentido',
        'desde hace semanas no duermo',
        // E2
        'sin ganas de nada',
        'faltando a clase',
        // E3 — carga / better-off-without-me (sin ideación explícita)
        'estarian mejor sin',
        'cargar conmigo',
        'mejor sin mi',
        'mejor sin tener que cargar',
        // Movida desde R-URGENCIA-MEDICA en review del PR #10: sola no es
        // urgencia; con alcohol/pastillas el caso ya cae en rojo (E16).
        'no me puedo calmar',
      ],
    },
  ],
};
