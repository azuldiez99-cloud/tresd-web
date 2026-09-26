import type { Media, Proyecto } from '@/payload-types'

/** Tipos de proyecto: opciones del CMS y rótulo en el sitio (una sola fuente). */
export const TIPOS_PROYECTO = [
  { label: 'Vivienda', value: 'vivienda' },
  { label: 'Múltiples unidades', value: 'multi-unidad' },
  { label: 'Oficina', value: 'oficina' },
  { label: 'Comercial', value: 'comercial' },
] as const satisfies { label: string; value: Proyecto['tipo'] }[]

export function rotuloTipo(tipo: Proyecto['tipo']): string {
  return TIPOS_PROYECTO.find((t) => t.value === tipo)?.label ?? tipo
}

/** "Múltiples unidades · 85 unidades" — solo lo cargado; nunca un dato inventado. */
export function datosProyecto(p: Pick<Proyecto, 'tipo' | 'unidades'>): string {
  const partes: string[] = [rotuloTipo(p.tipo)]
  if (p.unidades) partes.push(`${p.unidades} ${p.unidades === 1 ? 'unidad' : 'unidades'}`)
  return partes.join(' · ')
}

/** Orígenes que no son fotos de la obra: generadas, renders y stock (docs/11 §4). */
const NO_DOCUMENTALES = new Set<Media['tipoOrigen']>(['generada', 'render', 'stock'])

/**
 * Honestidad visual (docs/11 §4.3): el aviso "Imágenes ilustrativas" va si el proyecto está marcado
 * como conceptual o si alguna de las imágenes que se muestran no es una foto real. Se muestra
 * siempre, también con los avisos de ejemplo apagados.
 */
export function llevaAvisoIlustrativas(
  proyecto: Pick<Proyecto, 'esConceptual'>,
  imagenes: (Media | number | null | undefined)[],
): boolean {
  return (
    Boolean(proyecto.esConceptual) ||
    imagenes.some((i) => typeof i === 'object' && i !== null && NO_DOCUMENTALES.has(i.tipoOrigen))
  )
}
