export type {
  SesionChat,
  ResultadoTurno,
  OrigenRespuesta,
  OpcionesConversar,
  PaqueteIdentidad,
  EventoTurno,
  EmisorEventos,
} from './types';
export { crearSesion, conversar } from './conversar';
export { guionEstatico, fallbackPorBanda } from './guiones-estaticos';
export { filtroSalida } from './filtro-salida';
export { REGLAS_SALIDA } from './reglas-salida';
export { IDENTIDAD_BORRADOR, textoSistemaIdentidad } from './identidad-borrador';
export { EmisorConsola, EmisorNulo, hashearSesionId } from './eventos';
