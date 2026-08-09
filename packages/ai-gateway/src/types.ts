/**
 * Contrato del AI gateway — punto de integración entre el carril de
 * Experiencia / pipeline de chat y cualquier proveedor LLM.
 * ADR-0004: todo acceso pasa por ProveedorIA; datos reales solo tras
 * cumplimiento verificado. En desarrollo: sintetico: true obligatorio
 * para proveedores reales.
 */

export interface MensajeChat {
  rol: 'sistema' | 'usuario' | 'asistente';
  contenido: string;
}

export interface OpcionesIA {
  /**
   * Obligatorio. Sin `true`, ningún proveedor real puede llamar al LLM
   * (guardSintetico). El flag es el contrato explícito — no se infiere
   * del texto del usuario.
   */
  sintetico: boolean;
  temperatura?: number;
  maxTokens?: number;
}

export interface RespuestaIA {
  contenido: string;
  proveedor: string;
}

export interface ProveedorIA {
  readonly nombre: string;
  responder(mensajes: MensajeChat[], opciones: OpcionesIA): Promise<RespuestaIA>;
}
