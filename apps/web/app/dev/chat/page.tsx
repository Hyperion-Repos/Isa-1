'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import type { Banda } from '@isa/safety-router';
import type { ResultadoTurno } from '@isa/chat-pipeline';

type ProveedorId = 'falso' | 'deepseek';

interface RespuestaApi extends ResultadoTurno {
  bandaSesion: Banda;
  proveedorUsado: string;
}

interface Turno {
  mensaje: string;
  resultado: RespuestaApi;
}

const ETIQUETA_ORIGEN: Record<ResultadoTurno['origen'], string> = {
  llm: 'LLM',
  guion_estatico: 'guión estático',
  fallback: 'fallback',
  filtro_salida: 'filtro de salida',
};

/**
 * Banco de pruebas del pipeline (issues #13 y #15). El navegador habla con
 * /api/dev-chat: la sesión, la banda y la clave del proveedor viven en el
 * servidor. SOLO datos sintéticos — nunca un caso real identificable.
 */
export default function ChatDePrueba() {
  const sesionIdRef = useRef<string>(crypto.randomUUID());
  const [proveedor, setProveedor] = useState<ProveedorId>('falso');
  const [texto, setTexto] = useState('');
  const [turnos, setTurnos] = useState<Turno[]>([]);
  const [bandaSesion, setBandaSesion] = useState<Banda>('verde');
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function enviar() {
    const mensaje = texto.trim();
    if (mensaje === '' || enviando) return;
    setEnviando(true);
    setError(null);
    setTexto('');
    try {
      const res = await fetch('/api/dev-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sesionId: sesionIdRef.current, mensaje, proveedor }),
      });
      if (!res.ok) {
        setError(`La ruta respondió ${res.status}. ¿El servidor está corriendo?`);
        return;
      }
      const resultado = (await res.json()) as RespuestaApi;
      setTurnos((t) => [...t, { mensaje, resultado }]);
      setBandaSesion(resultado.bandaSesion);
    } catch {
      setError('No se pudo contactar la ruta /api/dev-chat.');
    } finally {
      setEnviando(false);
    }
  }

  function reiniciar() {
    sesionIdRef.current = crypto.randomUUID();
    setTurnos([]);
    setTexto('');
    setBandaSesion('verde');
    setError(null);
  }

  return (
    <main>
      <h1>Chat de prueba del pipeline</h1>
      <p className="aviso-legal">
        Herramienta interna. Guiones <strong>BORRADOR sin firma clínica</strong>. Solo
        datos sintéticos — nunca escribas un caso real de una persona identificable.
        {proveedor === 'deepseek' ? (
          <>
            {' '}
            <strong>
              Proveedor real activo: cada mensaje viaja a la API de DeepSeek.
            </strong>
          </>
        ) : null}
      </p>

      <fieldset
        style={{ border: '1px solid var(--linea)', borderRadius: 10, marginBottom: '1rem' }}
      >
        <legend className="nota">Proveedor</legend>
        <label style={{ marginRight: '1.25rem' }}>
          <input
            type="radio"
            name="proveedor"
            checked={proveedor === 'falso'}
            onChange={() => setProveedor('falso')}
          />{' '}
          Falso (sin red)
        </label>
        <label>
          <input
            type="radio"
            name="proveedor"
            checked={proveedor === 'deepseek'}
            onChange={() => setProveedor('deepseek')}
          />{' '}
          DeepSeek real (solo sintético)
        </label>
      </fieldset>

      <p>
        Banda de la sesión:{' '}
        <span className={`banda-chip banda-${bandaSesion}`}>
          {bandaSesion.replace('_', ' ')}
        </span>{' '}
        <span className="nota">
          Vive en el servidor y solo escala; reinicia para empezar de cero.
        </span>
      </p>

      {turnos.map((turno, i) => (
        <div key={i}>
          <div className="tarjeta" style={{ marginLeft: '3rem', background: 'var(--crema)' }}>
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
                {turno.resultado.llmInvocado ? 'sí' : 'no'} · proveedor:{' '}
                {turno.resultado.proveedorUsado}
                {turno.resultado.motivo ? ` · motivo: ${turno.resultado.motivo}` : ''}
              </span>
            </p>
          </div>
        </div>
      ))}

      {error ? (
        <p className="aviso-legal" style={{ borderLeftColor: 'var(--terracota)' }}>
          {error}
        </p>
      ) : null}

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
