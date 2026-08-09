export { PERMISOS, type Permiso, type RegistroConsentimiento, type AlmacenConsentimientos } from './types';
export { AlmacenEnMemoria } from './memoria';
export { AlmacenSupabase } from './supabase';
export {
  crearAlmacenConsentimientos,
  modoAlmacenDesdeEnv,
  type ModoAlmacen,
} from './factory';
