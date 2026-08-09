'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import {
  modulosPermitidos,
  PAQUETE_BORRADOR,
  SesionSeguridad,
  type Evaluacion,
} from '@isa/safety-router';

interface Turno {
  texto: string;
  evaluacion: Evaluacion;
}

/**
 * Banco de pruebas interno del semáforo. Herramienta del equipo (y de la
 * futura revisión clínica): escribe un mensaje sintético y mira qué banda,
 * reglas y módulos resultan. SOLO datos sintéticos — nunca casos reales.
 */
export default function BancoDePruebas() {
  const sesionRef = useRef<SesionSeguridad | null>(null);
  if (sesionRef.current === null) sesionRef.current = new SesionSeguridad(PAQUETE_BORRADOR);

  const [texto, setTexto] = useState('');
  const [turnos, setTurnos] = useState<Turno[]>([]);

  function evaluar() {
    if (!sesionRef.current) return;
    const evaluacion = sesionRef.current.aplicar([{ tipo: 'texto', texto }]);
    setTurnos((t) => [...t, { texto, evaluacion }]);
    setTexto('');
  }

  function reiniciarSesion() {
    sesionRef.current = new SesionSeguridad(PAQUETE_BORRADOR);
    setTurnos([]);
  }

  const banda = sesionRef.current.banda;

  return (
    <main>
      <h1>Banco de pruebas del semáforo</h1>
      <p className="aviso-legal">
        Paquete de reglas <strong>{PAQUETE_BORRADOR.version}</strong> —{' '}
        <strong>BORRADOR SIN FIRMA CLÍNICA</strong>. Solo datos sintéticos; nunca escribas
        un caso real de una persona identificable.
      </p>

      <p>
        Banda actual de la sesión:{' '}
        <span className={`banda-chip banda-${banda}`}>{banda.replace('_', ' ')}</span>
      </p>
      <p className="nota">
        Módulos permitidos: {modulosPermitidos(banda).join(', ')}. La banda solo escala;
        bajar exige protocolo (reinicia la sesión para empezar de cero).
      </p>

      <label className="nota" htmlFor="entrada">
        Mensaje sintético:
      </label>
      <textarea
        id="entrada"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="p. ej.: mañana tengo parcial y no he dormido nada"
      />
      <button className="btn btn-primario" onClick={evaluar} style={{ marginTop: '0.75rem' }}>
        Evaluar
      </button>
      <button className="btn btn-secundario" onClick={reiniciarSesion}>
        Reiniciar sesión de prueba
      </button>

      {turnos
        .slice()
        .reverse()
        .map((turno, i) => (
          <div className="tarjeta" key={turnos.length - i}>
            <p style={{ marginBottom: '0.4rem' }}>«{turno.texto}»</p>
            <p style={{ margin: 0 }}>
              <span className={`banda-chip banda-${turno.evaluacion.banda}`}>
                {turno.evaluacion.banda.replace('_', ' ')}
              </span>{' '}
              <span className="nota">
                {turno.evaluacion.reglasDisparadas.length > 0
                  ? `reglas: ${turno.evaluacion.reglasDisparadas.join(', ')}`
                  : 'sin reglas disparadas'}
              </span>
            </p>
          </div>
        ))}

      <p style={{ marginTop: '2rem' }}>
        <Link className="enlace-discreto" href="/">
          ← Volver
        </Link>
      </p>
    </main>
  );
}
