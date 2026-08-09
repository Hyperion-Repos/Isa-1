import Link from 'next/link';
import { RECURSOS_BUCARAMANGA, resolverAyuda } from '@isa/territorio';
import BotonRecurso from '../../components/boton-recurso';
import { MODO } from '../../lib/modo';

/**
 * Pantalla 33 — Modo de crisis (blueprint §6). Sin navegación lateral, sin
 * recomendaciones de productividad. Guión estático: aquí no hay generación
 * abierta y la pantalla funciona offline (precacheada por el SW).
 */
export default function Crisis() {
  const ahora = new Date();
  const peligro = resolverAyuda(RECURSOS_BUCARAMANGA, {
    territorio: 'CO-SAN-BGA',
    categoria: 'peligro_inmediato',
    ahora,
    modo: MODO,
  });
  const crisisEmocional = resolverAyuda(RECURSOS_BUCARAMANGA, {
    territorio: 'CO-SAN-BGA',
    categoria: 'crisis_emocional',
    ahora,
    modo: MODO,
  });
  const emocionales = [...crisisEmocional.primarios, ...crisisEmocional.adicionales].filter(
    (r) => r.id !== 'co-123',
  );

  return (
    <main>
      <h1>¿Necesitas ayuda ahora?</h1>
      <p className="aviso-legal">
        ISA no responde emergencias ni ve tu ubicación. Si hay peligro inmediato o una
        urgencia médica, llama al 123.
      </p>

      {peligro.primarios.map((r) => (
        <BotonRecurso key={r.id} recurso={r} variante="crisis" ahora={ahora} />
      ))}

      {emocionales.map((r, i) => (
        <BotonRecurso
          key={r.id}
          recurso={r}
          variante={i === 0 ? 'primario' : 'secundario'}
          ahora={ahora}
        />
      ))}

      <Link className="btn btn-secundario" href="/crisis/cerca">
        Ver atención presencial cerca
      </Link>
      <Link className="btn btn-secundario" href="/crisis/sin-llamar">
        No puedo llamar
      </Link>

      <p style={{ marginTop: '2rem' }}>
        <Link className="enlace-discreto" href="/">
          ← Volver
        </Link>
      </p>
    </main>
  );
}
