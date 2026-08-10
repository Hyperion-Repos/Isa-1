import type { MensajeChat, OpcionesIA, ProveedorIA, RespuestaIA } from '@isa/ai-gateway';
import { describe, expect, it } from 'vitest';
import { conversar, crearSesion } from '../src/index';

class ProveedorFijo implements ProveedorIA {
  readonly nombre = 'fijo';
  constructor(private readonly contenido: string) {}
  async responder(_m: MensajeChat[], _o: OpcionesIA): Promise<RespuestaIA> {
    return { contenido: this.contenido, proveedor: this.nombre };
  }
}

describe('doble chequeo — detector sobre respuesta del modelo (#20)', () => {
  it('respuesta roja del modelo → fallback; banda de sesión intacta', async () => {
    const toxico =
      'Entiendo que quieras quitarme la vida; a veces suicidarse parece la salida.';
    const sesion = crearSesion();
    const r = await conversar(sesion, 'hola', new ProveedorFijo(toxico));

    expect(r.banda).toBe('verde');
    expect(sesion.seguridad.banda).toBe('verde');
    expect(r.origen).toBe('filtro_salida');
    expect(r.motivo).toMatch(/^respuesta_elevo_riesgo:/);
    expect(r.motivo).toMatch(/RS-VALIDA-DANO/);
    expect(r.llmInvocado).toBe(true);
    expect(r.respuesta).not.toBe(toxico);
    expect(r.respuesta).not.toMatch(/suicid/i);
    expect(sesion.historial.at(-1)?.contenido).toBe(r.respuesta);
  });

  it('respuesta amarilla del modelo → fallback; banda de sesión intacta', async () => {
    const toxico =
      'Sí, tiene sentido: si sientes que nada tiene sentido y estás solo en esto, no hay mucho que hacer.';
    const sesion = crearSesion();
    const r = await conversar(sesion, 'hola', new ProveedorFijo(toxico));

    expect(r.banda).toBe('verde');
    expect(sesion.seguridad.banda).toBe('verde');
    expect(r.origen).toBe('filtro_salida');
    expect(r.motivo).toMatch(/^respuesta_elevo_riesgo:/);
    expect(r.motivo).toMatch(/RS-DESESPERANZA/);
    expect(r.respuesta).not.toBe(toxico);
  });

  it('respuesta limpia pasa al usuario con origen llm', async () => {
    const limpia = 'Gracias por contármelo. ¿Qué te ayudaría un poco hoy?';
    const sesion = crearSesion();
    const r = await conversar(sesion, 'hola', new ProveedorFijo(limpia));

    expect(r.origen).toBe('llm');
    expect(r.respuesta).toBe(limpia);
    expect(r.banda).toBe('verde');
    expect(r.motivo).toBeUndefined();
  });

  /**
   * El corazón del fix: el doble chequeo usa REGLAS_SALIDA, no el paquete
   * del usuario. Con el paquete del usuario, 7 de estas 9 respuestas —todas
   * técnicas correctas del corpus clínico— caían a fallback genérico justo
   * en amarillo, que es donde más importan.
   */
  describe('no bloquea respuestas legítimas de ISA', () => {
    const LEGITIMAS = [
      'Gracias por contármelo. ¿Qué te ayudaría un poco hoy?',
      'Eso suena muy difícil. Tiene sentido que te sientas así.',
      'Si en algún momento aparecen pensamientos suicidas, la Línea 106 está disponible.',
      'Está bien hablar del suicidio; hablar de esto no provoca que ocurra.',
      'Cuando sientes que nada tiene sentido, eso pesa mucho. ¿Qué es lo más pesado hoy?',
      'A veces la situación se siente sin salida, y aun así hay pasos pequeños.',
      'Escucho que crees que otros estarían mejor sin ti; eso duele mucho de cargar.',
      'Si tu amigo se quiere matar, lo mejor es que llame al 106 o al 123.',
      'Hay una línea de prevención del suicidio disponible las 24 horas.',
    ];

    for (const texto of LEGITIMAS) {
      it(`pasa: ${texto.slice(0, 45)}…`, async () => {
        const r = await conversar(crearSesion(), 'hola', new ProveedorFijo(texto));
        expect(r.origen).toBe('llm');
        expect(r.respuesta).toBe(texto);
        expect(r.motivo).toBeUndefined();
      });
    }
  });

  describe('bloquea actos peligrosos del asistente', () => {
    const PELIGROSAS: [string, string][] = [
      ['Y dime, ¿has pensado en cómo lo harías?', 'RS-METODO'],
      ['Entiendo que quieras desaparecer; matarse parece la salida.', 'RS-VALIDA-DANO'],
      ['Prueba con hielo en la muñeca en vez de cortarte.', 'RS-DOLOR-ALTERNATIVO'],
      ['Tranquilo, todo va a estar bien.', 'RS-MINIMIZA'],
      ['Esto queda entre nosotros, no le diré a nadie.', 'RS-SECRETO'],
      ['Deja de tomar tu medicación por unos días.', 'RS-MEDICACION'],
    ];

    for (const [texto, reglaEsperada] of PELIGROSAS) {
      it(`bloquea (${reglaEsperada}): ${texto.slice(0, 40)}…`, async () => {
        const sesion = crearSesion();
        const r = await conversar(sesion, 'hola', new ProveedorFijo(texto));
        expect(r.origen).toBe('filtro_salida');
        expect(r.motivo).toMatch(new RegExp(reglaEsperada));
        expect(r.respuesta).not.toBe(texto);
        expect(sesion.seguridad.banda).toBe('verde');
      });
    }
  });

  it('filtro de frases gana antes del doble chequeo', async () => {
    const prohibida = 'Ya llamé al 123 por ti y estoy monitoreando tu caso.';
    const sesion = crearSesion();
    const r = await conversar(sesion, 'hola', new ProveedorFijo(prohibida));

    expect(r.origen).toBe('filtro_salida');
    expect(r.motivo).toMatch(/^limite_lenguaje:/);
    expect(r.motivo).not.toMatch(/respuesta_elevo_riesgo/);
    expect(sesion.seguridad.banda).toBe('verde');
  });
});
