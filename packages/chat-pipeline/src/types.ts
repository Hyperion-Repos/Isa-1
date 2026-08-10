import type { MensajeChat } from '@isa/ai-gateway';
import type { Banda, SesionSeguridad } from '@isa/safety-router';

export interface SesionChat {
  /** Identificador opaco de sesión; en eventos solo viaja hasheado (#22). */
  id: string;
  seguridad: SesionSeguridad;
  historial: MensajeChat[];
}

/**
 * Paquete de identidad versionado. El system prompt es DATO, no código:
 * la firma clínica (B2) reemplaza el paquete sin tocar el pipeline.
 */
export interface PaqueteIdentidad {
  id: string;
  version: string;
  estado: 'borrador_sin_firma' | 'firmado';
  firmadoPor: string | null;
  texto: string;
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
  /** Versión del paquete de identidad inyectado (aunque no se llame al LLM). */
  versionIdentidad: string;
  /**
   * Presente cuando origen es 'fallback' o 'filtro_salida': por qué no se
   * usó la respuesta del LLM. Texto técnico del error o del filtro — nunca
   * contenido del usuario. Alimentará el monitoreo del diagrama 9b.
   */
  motivo?: string;
}

/**
 * Evento de turno sin contenido (B1 §7 / diagrama 9b / issue #22).
 * Jamás incluye texto del mensaje ni de la respuesta.
 */
export interface EventoTurno {
  fechaIso: string;
  sesionIdHasheado: string;
  banda: Banda;
  origen: OrigenRespuesta;
  llmInvocado: boolean;
  proveedor: string;
  versionPaqueteReglas: string;
  versionIdentidad: string;
  /** Solo cuando hubo llamada al LLM. */
  latenciaMs?: number;
  motivo?: string;
}

export interface EmisorEventos {
  emitir(evento: EventoTurno): void;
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
  /**
   * Emisor de eventos sin contenido (issue #22). Default: EmisorNulo.
   * En /api/dev-chat se usa EmisorConsola.
   */
  emisor?: EmisorEventos;
}
