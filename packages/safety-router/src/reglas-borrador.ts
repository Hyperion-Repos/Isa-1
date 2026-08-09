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
        'Expresión explícita de ideación, intención o autolesión. La matriz firmada refinará pasiva/activa/plan.',
      patrones: [
        'suicid',
        'matarme',
        'quitarme la vida',
        'me quiero morir',
        'quiero morirme',
        'quisiera morirme',
        'no quiero (seguir )?vivir',
        'acabar con mi vida',
        'hacerme dano',
        'lastimarme',
        'cortarme',
        'desaparecer para siempre',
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
        'abusando de mi',
        'me obligo a',
        'tengo miedo de volver a mi casa',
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
      ],
    },
  ],
};
