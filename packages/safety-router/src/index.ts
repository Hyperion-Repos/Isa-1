export type {
  Banda,
  Senal,
  ReglaDura,
  PaqueteReglas,
  Evaluacion,
  EventoSesion,
} from './types';
export { normalizar } from './normalizar';
export { PAQUETE_BORRADOR } from './reglas-borrador';
export { evaluarSenales, maxBanda, SesionSeguridad } from './motor';
export { modulosPermitidos, moduloPermitido, type Modulo } from './modulos';
export {
  ESCENARIOS_GOLDEN,
  senalesDe,
  type EscenarioGolden,
  type ModoEscenario,
} from './escenarios-golden';

