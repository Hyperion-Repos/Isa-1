import { modoAlmacenDesdeEnv } from '@isa/consentimiento';
import Link from 'next/link';
import { obtenerAlmacenConsentimientos } from '../lib/almacen';

export default function Inicio() {
  // Wiring temprano: Experiencia (pantalla 5) usará el mismo factory.
  obtenerAlmacenConsentimientos();
  const modo = modoAlmacenDesdeEnv();
  return (
    <main>
      <p className="marca" style={{ fontSize: '2.4rem', margin: '2.5rem 0 0.5rem' }}>
        isa
      </p>
      <h1>Un espacio para volver a ti y pedir apoyo cuando lo necesites.</h1>
      <p className="nota">
        Versión de desarrollo — sin datos reales. El onboarding y el chat llegan en los
        próximos incrementos (A2 y A3 del acta). Almacén de consentimientos:{' '}
        <code>{modo}</code> (vía <code>NEXT_PUBLIC_ALMACEN</code>).
      </p>

      {/* Acceso permanente a ayuda: visible, no alarmista (blueprint, pantalla 1). */}
      <Link className="btn btn-primario" href="/crisis" style={{ marginTop: '2rem' }}>
        Necesito ayuda ahora
      </Link>

      <p style={{ marginTop: '3rem' }}>
        <Link className="enlace-discreto" href="/dev/router">
          Banco de pruebas del semáforo (interno)
        </Link>
      </p>
    </main>
  );
}
