/**
 * Tipos del safety router de ISA.
 *
 * El semáforo es interno: el estudiante nunca recibe una etiqueta como
 * «estás en rojo»; recibe una interfaz y una acción acordes (blueprint §6,
 * regla transversal). `info_insuficiente` nunca baja automáticamente a verde
 * (blueprint §7).
 */

export type Banda = 'verde' | 'amarillo' | 'rojo' | 'info_insuficiente';

/**
 * Señales que entran al motor. El botón «Necesito ayuda ahora» NO es una
 * señal: pedir ayuda no etiqueta a la persona; solo navega a la ruta de
 * crisis.
 */
export interface Senal {
  tipo: 'texto' | 'cuestionario' | 'baja_confianza';
  /** Texto libre o transcripción (para tipo 'texto'). */
  texto?: string;
  /** Instrumento del ítem (para tipo 'cuestionario'), p. ej. 'PHQ9'. */
  instrumento?: string;
  /** Ítem respondido, p. ej. 'phq9_item9'. */
  itemId?: string;
  /** Valor de la respuesta del ítem. */
  valor?: number;
}

export interface ReglaDura {
  id: string;
  descripcion: string;
  /** Banda mínima que impone la regla. Una regla nunca baja la banda. */
  banda: Exclude<Banda, 'verde'>;
  /** Patrones regex (case-insensitive) sobre texto normalizado sin tildes. */
  patrones?: string[];
  /** Disparo por respuesta de cuestionario. */
  item?: { instrumento: string; itemId: string; valorMinimo: number };
}

/**
 * Paquete de reglas versionado. El contenido clínico es DATO, no código:
 * la matriz firmada (B1) reemplaza el paquete sin tocar el motor.
 */
export interface PaqueteReglas {
  id: string;
  version: string;
  estado: 'borrador_sin_firma' | 'firmado';
  firmadoPor: string | null;
  reglas: ReglaDura[];
}

export interface Evaluacion {
  banda: Banda;
  reglasDisparadas: string[];
  paquete: Pick<PaqueteReglas, 'id' | 'version' | 'estado'>;
}

export interface EventoSesion {
  tipo: 'evaluacion' | 'reset_por_protocolo';
  banda: Banda;
  detalle: string;
}
