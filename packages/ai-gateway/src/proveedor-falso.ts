import type { MensajeChat, OpcionesIA, ProveedorIA, RespuestaIA } from './types';

/**
 * Proveedor determinista para desarrollo, tests y UI sin red.
 * No llama a ningún LLM; no requiere API key ni guard sintético
 * (el guard protege proveedores reales).
 */
const RESPUESTAS: Record<string, string> = {
  hola: 'Hola. Soy ISA en modo de prueba. ¿En qué te puedo acompañar hoy?',
  'como estas': 'Estoy aquí para acompañarte. Cuéntame cómo te sientes.',
  gracias: 'De nada. Estoy aquí si me necesitas.',
};

const FALLBACK =
  'Recibí tu mensaje (respuesta sintética de prueba). Cuando el pipeline de chat esté listo, aquí hablará el proveedor real detrás del gateway.';

function ultimoUsuario(mensajes: MensajeChat[]): string {
  for (let i = mensajes.length - 1; i >= 0; i--) {
    const m = mensajes[i];
    if (m?.rol === 'usuario') return m.contenido.trim().toLowerCase();
  }
  return '';
}

export class ProveedorFalso implements ProveedorIA {
  readonly nombre = 'falso';

  async responder(mensajes: MensajeChat[], _opciones: OpcionesIA): Promise<RespuestaIA> {
    const clave = ultimoUsuario(mensajes);
    const contenido = RESPUESTAS[clave] ?? FALLBACK;
    return { contenido, proveedor: this.nombre };
  }
}
