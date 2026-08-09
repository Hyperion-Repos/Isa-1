import type { MensajeChat } from '@isa/ai-gateway';
import type { Banda, SesionSeguridad } from '@isa/safety-router';

export interface SesionChat {
  seguridad: SesionSeguridad;
  historial: MensajeChat[];
}

export type OrigenRespuesta =
  | 'guion_estatico'
  | 'llm'
  | 'fallback'
  | 'filtro_salida';

export interface ResultadoTurno {
  respuesta: string;
  banda: Banda;
  origen: OrigenRespuesta;
  llmInvocado: boolean;
}

export interface OpcionesConversar {
  /** Abortar la llamada al LLM tras este tiempo (ms). Default: 8000. */
  timeoutMs?: number;
  /**
   * Señales a evaluar en lugar de `{ tipo: 'texto', texto: mensaje }`.
   * Útil para baja_confianza (E13) y tests del golden set.
   */
  senales?: import('@isa/safety-router').Senal[];
  /**
   * Declara que TODO el contenido del turno es sintético (ADR-0004).
   * Default: false — con un proveedor real, el guard del gateway bloqueará
   * la llamada salvo que el borde de la app lo marque conscientemente.
   * Marcar true sobre datos que no son sintéticos viola el ADR-0004.
   */
  sintetico?: boolean;
}
