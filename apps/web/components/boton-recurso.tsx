import type { RecursoTerritorial } from '@isa/territorio';
import { estaVigente } from '@isa/territorio';

/**
 * Un recurso de la Red de ayuda como botón grande. El deep link (tel:,
 * wa.me, mapa) lo inicia SIEMPRE la persona con un toque; ISA no llama,
 * no escribe y no comparte ubicación (blueprint, pantalla 33).
 */
export default function BotonRecurso({
  recurso,
  variante,
  ahora,
}: {
  recurso: RecursoTerritorial;
  variante: 'crisis' | 'primario' | 'secundario';
  ahora: Date;
}) {
  const sinVerificar = !estaVigente(recurso, ahora);
  const externo = recurso.accion.startsWith('http');
  return (
    <div className="tarjeta" style={{ padding: 0, border: 0, background: 'transparent' }}>
      <a
        className={`btn btn-${variante}`}
        href={recurso.accion}
        {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {etiquetaAccion(recurso)}
        {recurso.horario_declarado ? (
          <span className="btn-sub">{recurso.horario_declarado}</span>
        ) : null}
      </a>
      {sinVerificar ? <span className="badge-sin-verificar">Sin verificar</span> : null}
      {recurso.etiqueta_precision ? <p className="nota">{recurso.etiqueta_precision}</p> : null}
    </div>
  );
}

function etiquetaAccion(recurso: RecursoTerritorial): string {
  switch (recurso.canal) {
    case 'telefono':
      return `Llamar · ${recurso.nombre}`;
    case 'whatsapp':
      return `Escribir por WhatsApp · ${recurso.nombre}`;
    case 'presencial':
      return `Cómo llegar · ${recurso.nombre}`;
    default:
      return recurso.nombre;
  }
}
