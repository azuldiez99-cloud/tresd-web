/**
 * Opciones de los formularios que usan el navegador y el servidor. Sin zod: los formularios las
 * importan al cargar, y la validación (con zod) llega aparte, cuando hace falta (D-041).
 */

/** Etapas de la obra: opciones del formulario y del CMS (una sola fuente). */
export const ETAPAS_OBRA = [
  { label: 'Proyecto', value: 'proyecto' },
  { label: 'En construcción', value: 'construccion' },
  { label: 'Terminación', value: 'terminacion' },
] as const

/** Opciones de /presupuesto que no son tipologías del CMS. */
export const OTRO_MUEBLE = 'otro-mueble'
export const OTRA_CONSULTA = 'otra-consulta'
