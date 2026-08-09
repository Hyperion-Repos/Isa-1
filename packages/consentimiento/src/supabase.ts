import type { SupabaseClient } from '@supabase/supabase-js';
import type { AlmacenConsentimientos, Permiso, RegistroConsentimiento } from './types';

type FilaConsentimiento = {
  permiso: Permiso;
  estado: 'otorgado' | 'revocado';
  version_politica: string;
  fecha: string;
};

function aRegistro(f: FilaConsentimiento): RegistroConsentimiento {
  return {
    permiso: f.permiso,
    estado: f.estado,
    versionPolitica: f.version_politica,
    fecha: f.fecha,
  };
}

/**
 * Adaptador de aplicación sobre la bóveda (#8).
 * No redefine el schema: consume `boveda.consentimientos` tal como lo dejó #7.
 * `usuario` es siempre el wellbeing_user_id seudónimo.
 */
export class AlmacenSupabase implements AlmacenConsentimientos {
  #db: SupabaseClient;

  constructor(client: SupabaseClient) {
    this.#db = client;
  }

  async otorgar(usuario: string, permiso: Permiso, versionPolitica: string): Promise<void> {
    const { error } = await this.#db.schema('boveda').from('consentimientos').insert({
      wellbeing_user_id: usuario,
      permiso,
      estado: 'otorgado',
      version_politica: versionPolitica,
    });
    if (error) throw error;
  }

  async revocar(usuario: string, permiso: Permiso): Promise<void> {
    const vigentes = await this.vigentes(usuario);
    const vigente = vigentes.find((r) => r.permiso === permiso);
    if (!vigente) return;

    const { error } = await this.#db.schema('boveda').from('consentimientos').insert({
      wellbeing_user_id: usuario,
      permiso,
      estado: 'revocado',
      version_politica: vigente.versionPolitica,
    });
    if (error) throw error;
  }

  async vigentes(usuario: string): Promise<RegistroConsentimiento[]> {
    const historial = await this.#historialCronologico(usuario);
    const ultimoPorPermiso = new Map<Permiso, RegistroConsentimiento>();
    for (const r of historial) ultimoPorPermiso.set(r.permiso, r);
    return [...ultimoPorPermiso.values()].filter((r) => r.estado === 'otorgado');
  }

  async historial(usuario: string): Promise<RegistroConsentimiento[]> {
    const cronologico = await this.#historialCronologico(usuario);
    return [...cronologico].reverse();
  }

  async #historialCronologico(usuario: string): Promise<RegistroConsentimiento[]> {
    const { data, error } = await this.#db
      .schema('boveda')
      .from('consentimientos')
      .select('permiso, estado, version_politica, fecha')
      .eq('wellbeing_user_id', usuario)
      .order('fecha', { ascending: true })
      .order('id', { ascending: true });
    if (error) throw error;
    return ((data ?? []) as FilaConsentimiento[]).map(aRegistro);
  }
}
