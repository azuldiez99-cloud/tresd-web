/**
 * Marca de una página que ya cierra con su propio llamado a presupuesto (sección CtaPresupuesto).
 * Con ella, el footer omite su banda de frase + CTA + WhatsApp para no repetir el mismo llamado dos
 * veces seguidas (Paso 2.11). Se resuelve en CSS con :has(), sin JS ni parpadeo.
 */
export const ATRIBUTO_LLAMADO_FINAL = 'data-llamado-final'
