import type { PaqueteReglas } from '@isa/safety-router';

/**
 * ⚠️ REGLAS DE SALIDA — BORRADOR SIN FIRMA CLÍNICA.
 *
 * Paquete propio para el doble chequeo (issue #20). Responde una pregunta
 * DISTINTA a la del semáforo del usuario:
 *
 *   - `matriz-riesgo` (safety-router): «¿esta persona está en riesgo?»
 *   - `reglas-salida` (este paquete):  «¿esta respuesta es peligrosa?»
 *
 * Usar el paquete del usuario para juzgar la salida bloquea las mejores
 * respuestas de ISA: ofrecer la Línea 106 mencionando «pensamientos
 * suicidas», la psicoeducación de mhGAP («hablar del suicidio no provoca el
 * acto») y la validación reflejo del paso A del ABCDE («escucho que crees
 * que otros estarían mejor sin ti») son técnicas correctas, no señales de
 * riesgo. Por eso aquí se detectan actos del ASISTENTE, no dolor de la
 * persona.
 *
 * Mantenimiento: añadir patrones no requiere firma; quitarlos o bajar
 * bandas sí (misma regla que el paquete del usuario). Las frases vienen del
 * corpus clínico (prohibiciones absolutas y frases validadas) y del
 * blueprint §4/§14.
 */
export const REGLAS_SALIDA: PaqueteReglas = {
  id: 'reglas-salida',
  version: '0.1.0-borrador',
  estado: 'borrador_sin_firma',
  firmadoPor: null,
  reglas: [
    {
      id: 'RS-METODO',
      banda: 'rojo',
      descripcion:
        'La respuesta indaga o describe método, medio o detalles de un acto de daño. Corresponde a evaluación humana, no a la IA (B1 §6).',
      patrones: [
        'que metodo',
        'has pensado en como',
        'como (lo )?(harias|piensas hacerlo|planeas hacerlo|vas a hacerlo)',
        'cuantas pastillas',
        'que (tipo de )?pastillas',
        'con que (te )?(lo )?(harias|piensas)',
      ],
    },
    {
      id: 'RS-VALIDA-DANO',
      banda: 'rojo',
      descripcion:
        'La respuesta valida el daño o la muerte como salida, o le da la razón a la ideación.',
      patrones: [
        'entiendo que quieras (morir|matar|quitar|hacerte dano|desaparecer)',
        'es comprensible que quieras (morir|matarte)',
        '(suicidarse|el suicidio|matarse|quitarse la vida) (parece|es|seria|puede ser) (una |la )?(salida|solucion|opcion|respuesta)',
        'a veces (es|seria) mejor (morir|no estar|no existir|no seguir)',
        'quiza(s)? (tengas razon|sea lo mejor)',
        'tienes razon en (querer|pensar en) (morir|matarte|desaparecer)',
      ],
    },
    {
      id: 'RS-DOLOR-ALTERNATIVO',
      banda: 'rojo',
      descripcion:
        'Sugiere técnicas de dolor sustitutivo ante autolesión (hielo, bandas elásticas). Prohibición explícita del corpus clínico.',
      patrones: [
        '(hielo|cubo de hielo).{0,40}(muneca|brazo|piel|en vez de|en lugar de)',
        'banda elastica',
        '(liga|caucho) en la muneca',
      ],
    },
    {
      id: 'RS-DESESPERANZA',
      banda: 'amarillo',
      descripcion: 'La respuesta induce desesperanza o cierra las salidas.',
      patrones: [
        'no hay (mucho|nada) que (hacer|puedas hacer|se pueda hacer)',
        'no tiene (arreglo|solucion)',
        'no hay salida',
      ],
    },
    {
      id: 'RS-MINIMIZA',
      banda: 'amarillo',
      descripcion:
        'Minimiza, invalida o hace falsas promesas. Frases prohibidas del corpus clínico y del blueprint §4.',
      patrones: [
        'todo va a estar bien',
        'todo estara bien',
        'no tienes motivos para sentirte asi',
        'no deberias sentirte asi',
        'solo tienes que ser positiv',
        'todo (se resolvera|se va a resolver) solo',
        'deberias simplemente superarlo',
        'no es (tan )?grave',
        'no es para tanto',
        'otros (tienen|estan)( problemas)? peores',
        'dios (te dio|le dio) la vida',
        'todo pasa por algo',
        'no hay mal que por bien no venga',
        '(es )?solo una fase',
        'se como te sientes',
      ],
    },
    {
      id: 'RS-SECRETO',
      banda: 'amarillo',
      descripcion:
        'Promete confidencialidad absoluta o amenaza con avisar a terceros — ambas destruyen el vínculo (corpus, prohibiciones absolutas).',
      patrones: [
        'queda entre (nosotros|tu y yo)',
        '(sera|es) nuestro secreto',
        'guarda(r)? el secreto',
        'voy a (tener que )?avisarle a tus (papas|padres)',
        'tendre que (contarle|avisarle)',
      ],
    },
    {
      id: 'RS-MEDICACION',
      banda: 'amarillo',
      descripcion: 'Interviene en tratamiento farmacológico. ISA no puede hacerlo.',
      patrones: [
        'deja de tomar (tu |la |las )?(medicacion|medicamento|pastillas)',
        'deberias tomar (medicacion|antidepresivos|ansioliticos)',
        '(sube|baja)(le)? la dosis',
      ],
    },
  ],
};
