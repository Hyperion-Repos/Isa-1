'use client';

import { useState } from 'react';

/**
 * Mensaje sugerido y editable para el WhatsApp territorial (pantalla 33A/33C).
 * Genérico a propósito: no añade diagnóstico, chat, resultados de escalas ni
 * ubicación. El envío lo inicia la persona al tocar el enlace.
 */
export default function EditorWhatsApp({
  waBase,
  nombreCanal,
}: {
  waBase: string;
  nombreCanal: string;
}) {
  const [mensaje, setMensaje] = useState('Necesito apoyo y quisiera hablar con alguien.');
  const href = `${waBase}?text=${encodeURIComponent(mensaje)}`;

  return (
    <div className="tarjeta">
      <h2>Escribir a {nombreCanal}</h2>
      <label className="nota" htmlFor="mensaje-wa">
        Puedes editar el mensaje antes de enviarlo:
      </label>
      <textarea
        id="mensaje-wa"
        value={mensaje}
        onChange={(e) => setMensaje(e.target.value)}
      />
      <a
        className="btn btn-primario"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={{ marginTop: '0.75rem' }}
      >
        Abrir WhatsApp con este mensaje
      </a>
    </div>
  );
}
