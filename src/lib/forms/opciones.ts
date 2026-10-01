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

/** Servicio de taller (D-050): lo que se pide además del corte. Opciones del formulario y del email. */
export const TRABAJOS_TALLER = [
  { label: 'Pegado de canto', value: 'canto' },
  { label: 'Perforado', value: 'perforado' },
  { label: 'Mecanizado CNC', value: 'cnc' },
] as const

/** Servicio de taller: cómo se entregan las piezas. Opciones del formulario y del CMS. */
export const ENTREGAS_TALLER = [
  { label: 'Retiro en el taller', value: 'retiro' },
  { label: 'Envío', value: 'envio' },
] as const

/** Placas que se pueden pedir en un mismo pedido de taller. */
export const MAX_PLACAS_TALLER = 6
