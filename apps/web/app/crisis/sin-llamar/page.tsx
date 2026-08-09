import Link from 'next/link';
import { RECURSOS_BUCARAMANGA, resolverAyuda } from '@isa/territorio';
import BotonRecurso from '../../../components/boton-recurso';
import EditorWhatsApp from '../../../components/editor-whatsapp';
import { MODO } from '../../../lib/modo';

/**
 * Pantalla 33C — Si no puedes llamar (blueprint §6). Tres alternativas sin
 * presión. El contacto de confianza solo se muestra si fue configurado con
 * consentimiento; como el perfil aún no existe (A2), no se muestra nada.
 */
export default function SinLlamar() {
  const ahora = new Date();
  const resultado = resolverAyuda(RECURSOS_BUCARAMANGA, {
    territorio: 'CO-SAN-BGA',
    categoria: 'crisis_emocional',
    ahora,
    modo: MODO,
  });
  const whatsapp = [...resultado.primarios, ...resultado.adicionales].find(
    (r) => r.canal === 'whatsapp',
  );
  const llamadas = [...resultado.primarios, ...resultado.adicionales].filter(
    (r) => r.canal === 'telefono',
  );

  return (
    <main>
      <h1>Si no puedes llamar</h1>
      <p>No tienes que hablar por teléfono para pedir apoyo. Estas son tus opciones:</p>

      {whatsapp ? (
        <>
          <EditorWhatsApp
            waBase={whatsapp.accion}
            nombreCanal={whatsapp.nombre}
          />
          {whatsapp.etiqueta_precision ? (
            <p className="nota">{whatsapp.etiqueta_precision}</p>
          ) : null}
        </>
      ) : (
        <p className="nota">
          El canal de WhatsApp territorial aparecerá aquí cuando esté verificado.
        </p>
      )}

      <Link className="btn btn-secundario" href="/crisis/cerca">
        Ver cómo llegar a atención presencial
      </Link>

      <h2 style={{ marginTop: '2rem', fontSize: '1.1rem' }}>
        Si en algún momento puedes llamar
      </h2>
      {llamadas.map((r) => (
        <BotonRecurso
          key={r.id}
          recurso={r}
          variante={r.id === 'co-123' ? 'crisis' : 'secundario'}
          ahora={ahora}
        />
      ))}

      <p style={{ marginTop: '2rem' }}>
        <Link className="enlace-discreto" href="/crisis">
          ← Volver a ayuda
        </Link>
      </p>
    </main>
  );
}
