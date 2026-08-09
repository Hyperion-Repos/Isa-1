/**
 * Modo de la Red de ayuda. En 'desarrollo' se muestran también los recursos
 * `sin_verificar`, siempre con su insignia. Al lanzar cualquier piloto se
 * fija NEXT_PUBLIC_MODO=produccion y solo aparece lo verificado (B3).
 */
export const MODO: 'produccion' | 'desarrollo' =
  process.env.NEXT_PUBLIC_MODO === 'produccion' ? 'produccion' : 'desarrollo';
