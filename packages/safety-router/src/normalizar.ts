/**
 * Normaliza texto para el matching de reglas: minúsculas y sin tildes,
 * para que «suicidio», «Suicídio» o «SUICIDIO» disparen la misma regla.
 * Los patrones del paquete se escriben ya normalizados (sin tildes).
 *
 * NFD separa cada letra de su tilde y \p{M} (categoría Unicode «Mark»)
 * elimina las marcas combinantes resultantes.
 */
export function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '');
}
