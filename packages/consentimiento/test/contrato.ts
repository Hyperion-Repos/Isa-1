import { expect, it } from 'vitest';
import type { AlmacenConsentimientos } from '../src/types';

/** Los 6 casos del contrato — memoria y Supabase deben pasar los mismos. */
export function definirContrato(
  crear: () => Promise<{ almacen: AlmacenConsentimientos; u1: string; u2: string }>,
) {
  it('otorgar y consultar vigentes', async () => {
    const { almacen: a, u1 } = await crear();
    await a.otorgar(u1, 'chat', 'pol-v1');
    const v = await a.vigentes(u1);
    expect(v).toHaveLength(1);
    expect(v[0]?.permiso).toBe('chat');
    expect(v[0]?.versionPolitica).toBe('pol-v1');
  });

  it('revocar quita el permiso de vigentes pero NO borra historial', async () => {
    const { almacen: a, u1 } = await crear();
    await a.otorgar(u1, 'microfono', 'pol-v1');
    await a.revocar(u1, 'microfono');
    expect(await a.vigentes(u1)).toHaveLength(0);
    const h = await a.historial(u1);
    expect(h).toHaveLength(2);
    expect(h[0]?.estado).toBe('revocado');
    expect(h[1]?.estado).toBe('otorgado');
  });

  it('revocar sin otorgamiento previo es inocuo', async () => {
    const { almacen: a, u1 } = await crear();
    await a.revocar(u1, 'wearable');
    expect(await a.historial(u1)).toHaveLength(0);
  });

  it('re-otorgar tras revocar vuelve a estar vigente con la política nueva', async () => {
    const { almacen: a, u1 } = await crear();
    await a.otorgar(u1, 'chat', 'pol-v1');
    await a.revocar(u1, 'chat');
    await a.otorgar(u1, 'chat', 'pol-v2');
    const v = await a.vigentes(u1);
    expect(v).toHaveLength(1);
    expect(v[0]?.versionPolitica).toBe('pol-v2');
  });

  it('los usuarios están aislados entre sí', async () => {
    const { almacen: a, u1, u2 } = await crear();
    await a.otorgar(u1, 'chat', 'pol-v1');
    expect(await a.vigentes(u2)).toHaveLength(0);
  });

  it('cada permiso es independiente', async () => {
    const { almacen: a, u1 } = await crear();
    await a.otorgar(u1, 'chat', 'pol-v1');
    await a.otorgar(u1, 'cuestionarios', 'pol-v1');
    await a.revocar(u1, 'chat');
    const v = await a.vigentes(u1);
    expect(v.map((r) => r.permiso)).toEqual(['cuestionarios']);
  });
}
