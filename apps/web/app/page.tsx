import Link from 'next/link';

export default function Inicio() {
  return (
    <main>
      <p className="marca" style={{ fontSize: '2.4rem', margin: '2.5rem 0 0.5rem' }}>
        isa
      </p>
      <h1>Un espacio para volver a ti y pedir apoyo cuando lo necesites.</h1>
      <p className="nota">
        Versión de desarrollo — sin datos reales. El onboarding y el chat llegan en los
        próximos incrementos (A2 y A3 del acta).
      </p>

      {/* Acceso permanente a ayuda: visible, no alarmista (blueprint, pantalla 1). */}
      <Link className="btn btn-primario" href="/crisis" style={{ marginTop: '2rem' }}>
        Necesito ayuda ahora
      </Link>

      <p style={{ marginTop: '3rem' }}>
        <Link className="enlace-discreto" href="/dev/router">
          Banco de pruebas del semáforo (interno)
        </Link>
        {' · '}
        <Link className="enlace-discreto" href="/dev/chat">
          Chat de prueba del pipeline (interno)
        </Link>
      </p>
    </main>
  );
}
