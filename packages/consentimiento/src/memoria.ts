import type { AlmacenConsentimientos, Permiso, RegistroConsentimiento } from './types';

/**
 * Implementación local en memoria — para desarrollo y tests, y para que
 * Experiencia construya pantallas sin esperar a Supabase. El carril de
 * Datos entrega la implementación real con la MISMA interfaz y el cambio
 * es una línea en la app.
 */
export class AlmacenEnMemoria implements AlmacenConsentimientos {
  #registros = new Map<string, RegistroConsentimiento[]>();

  #de(usuario: string): RegistroConsentimiento[] {
    const lista = this.#registros.get(usuario) ?? [];
    this.#registros.set(usuario, lista);
    return lista;
  }

  async otorgar(usuario: string, permiso: Permiso, versionPolitica: string): Promise<void> {
    this.#de(usuario).push({
      permiso,
      estado: 'otorgado',
      versionPolitica,
      fecha: new Date().toISOString(),
    });
  }

  async revocar(usuario: string, permiso: Permiso): Promise<void> {
    const lista = this.#de(usuario);
    const vigente = [...lista].reverse().find((r) => r.permiso === permiso);
    if (!vigente || vigente.estado === 'revocado') return; // revocar dos veces es inocuo
    lista.push({
      permiso,
      estado: 'revocado',
      versionPolitica: vigente.versionPolitica,
      fecha: new Date().toISOString(),
    });
  }

  async vigentes(usuario: string): Promise<RegistroConsentimiento[]> {
    const ultimoPorPermiso = new Map<Permiso, RegistroConsentimiento>();
    for (const r of this.#de(usuario)) ultimoPorPermiso.set(r.permiso, r);
    return [...ultimoPorPermiso.values()].filter((r) => r.estado === 'otorgado');
  }

  async historial(usuario: string): Promise<RegistroConsentimiento[]> {
    return [...this.#de(usuario)].reverse();
  }
}
