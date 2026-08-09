'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { ProveedorFalso } from '@isa/ai-gateway';
import {
  conversar,
  crearSesion,
  type ResultadoTurno,
  type SesionChat,
} from '@isa/chat-pipeline';

interface Turno {
  mensaje: string;
  resultado: ResultadoTurno;
}

const ETIQUETA_ORIGEN: Record<ResultadoTurno['origen'], string> = {
  llm: 'LLM (falso)',
  guion_estatico: 'guión estático',
  fallback: 'fallback',
  filtro_salida: 'filtro de salida',
};

/**
 * Banco de pruebas del pipeline completo (issue #13): semáforo → gateway
 * (ProveedorFalso) → filtro → fallbacks. Herramienta interna del equipo;
 * SOLO datos sintéticos — nunca un caso real de una persona identificable.
 */
export default function ChatDePrueba() {
  const sesionRef = useRef<SesionChat | null>(null);
  if (sesionRef.current === null) sesionRef.current = crearSesion();
  const proveedorRef = useRef(new ProveedorFalso());

  const [texto, setTexto] = useState('');
  const [turnos, setTurnos] = useState<Turno[]>([]);
  const [enviando, setEnviando] = useState(false);

  async function enviar() {
    const mensaje = texto.trim();
    if (mensaje === '' || enviando || sesionRef.current === null) return;
    setEnviando(true);
    setTexto('');
    const resultado = await conversar(sesionRef.current, mensaje, proveedorRef.current);
    setTurnos((t) => [...t, { mensaje, resultado }]);
    setEnviando(false);
  }

  function reiniciar() {
    sesionRef.current = crearSesion();
    setTurnos([]);
    setTexto('');
  }

  return (
    <main>
      <h1>Chat de prueba del pipeline</h1>
      <p className="aviso-legal">
        Herramienta interna. Proveedor: <strong>falso</strong> (sin LLM real), guiones{' '}
        <strong>BORRADOR sin firma clínica</strong>. Solo datos sintéticos — nunca
        escribas un caso real de una persona identificable.
      </p>

      <p>
        Banda de la sesión:{' '}
        <span className={`banda-chip banda-${sesionRef.current.seguridad.banda}`}>
          {sesionRef.current.seguridad.banda.replace('_', ' ')}
        </span>{' '}
        <span className="nota">La banda solo escala; reinicia para empezar de cero.</span>
      </p>

      {turnos.map((turno, i) => (
        <div key={i}>
          <div
            className="tarjeta"
            style={{ marginLeft: '3rem', background: 'var(--crema)' }}
          >
            <p style={{ margin: 0 }}>{turno.mensaje}</p>
          </div>
          <div className="tarjeta">
            <p style={{ margin: '0 0 0.5rem' }}>{turno.resultado.respuesta}</p>
            <p style={{ margin: 0 }}>
              <span className={`banda-chip banda-${turno.resultado.banda}`}>
                {turno.resultado.banda.replace('_', ' ')}
              </span>{' '}
              <span className="nota">
                origen: {ETIQUETA_ORIGEN[turno.resultado.origen]} · LLM invocado:{' '}
                {turno.resultado.llmInvocado ? 'sí' : 'no'}
              </span>
            </p>
          </div>
        </div>
      ))}

      <label className="nota" htmlFor="mensaje">
        Mensaje sintético (Enter envía; Shift+Enter, salto de línea):
      </label>
      <textarea
        id="mensaje"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            void enviar();
          }
        }}
        placeholder="p. ej.: llevo un mes sin ganas de nada"
        disabled={enviando}
      />
      <button
        className="btn btn-primario"
        onClick={() => void enviar()}
        disabled={enviando}
        style={{ marginTop: '0.75rem' }}
      >
        {enviando ? 'Evaluando…' : 'Enviar'}
      </button>
      <button className="btn btn-secundario" onClick={reiniciar}>
        Reiniciar sesión de prueba
      </button>

      <p style={{ marginTop: '2rem' }}>
        <Link className="enlace-discreto" href="/dev/router">
          Banco de reglas (solo semáforo)
        </Link>
        {' · '}
        <Link className="enlace-discreto" href="/">
          ← Volver
        </Link>
      </p>
    </main>
  );
}
