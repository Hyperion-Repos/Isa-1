import Link from 'next/link';
import { RECURSOS_BUCARAMANGA, resolverAyuda } from '@isa/territorio';
import BotonRecurso from '../../../components/boton-recurso';
import { MODO } from '../../../lib/modo';

/**
 * Pantalla 33B — Atención presencial cerca (blueprint §6). Ciudad manual
 * por defecto; el GPS de una sola vez es trabajo futuro y siempre opt-in.
 * La app abre el mapa del teléfono; no promete cupo ni admisión.
 */
export default function AtencionCerca() {
  const ahora = new Date();
  const resultado = resolverAyuda(RECURSOS_BUCARAMANGA, {
    territorio: 'CO-SAN-BGA',
    categoria: 'atencion_presencial',
    ahora,
    modo: MODO,
  });
  const puntos = [...resultado.primarios, ...resultado.adicionales].filter(
    (r) => r.id !== 'co-123',
  );
  const el123 = [...resultado.primarios, ...resultado.adicionales].find((r) => r.id === 'co-123');

  return (
    <main>
      <h1>Atención presencial cerca de ti</h1>
      <p className="nota">
        Ciudad: <strong>Bucaramanga</strong> (el selector de ciudad llega con la Red
        territorial completa).
      </p>
      <p className="aviso-legal">
        ISA no conoce cupos, tiempos de espera, convenios EPS ni admisión. En peligro
        inmediato llama al 123.
      </p>

      {puntos.length === 0 ? (
        <p>
          Aún no hay puntos verificados para esta ciudad. Puedes llamar al 123 o al 106.
        </p>
      ) : (
        puntos.map((r) => (
          <BotonRecurso key={r.id} recurso={r} variante="secundario" ahora={ahora} />
        ))
      )}

      {el123 ? <BotonRecurso recurso={el123} variante="crisis" ahora={ahora} /> : null}

      <p style={{ marginTop: '2rem' }}>
        <Link className="enlace-discreto" href="/crisis">
          ← Volver a ayuda
        </Link>
      </p>
    </main>
  );
}
