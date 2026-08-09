import { describe } from 'vitest';
import { AlmacenEnMemoria } from '../src/memoria';
import { definirContrato } from './contrato';

/**
 * Contrato de comportamiento del almacén. La implementación de Supabase
 * (carril de Datos) debe pasar EXACTAMENTE estos mismos tests — ver
 * `almacen.supabase.test.ts`.
 */
describe('AlmacenConsentimientos — contrato (memoria)', () => {
  definirContrato(async () => ({
    almacen: new AlmacenEnMemoria(),
    u1: 'u1',
    u2: 'u2',
  }));
});
