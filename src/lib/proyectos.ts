import type { Media, Proyecto } from '@/payload-types'

/** Tipos de proyecto: opciones del CMS y rótulo en el sitio (una sola fuente). */
export const TIPOS_PROYECTO = [
  { label: 'Vivienda', value: 'vivienda' },
  { label: 'Múltiples unidades', value: 'multi-unidad' },
  { label: 'Oficina', value: 'oficina' },
  { label: 'Comercial', value: 'comercial' },
] as const satisfies { label: string; value: Proyecto['tipo'] }[]

/** Rótulo de cada tipo en el filtro de /proyectos ("Viviendas", no "Vivienda"). */
export const TIPOS_PLURAL: Record<Proyecto['tipo'], string> = {
  vivienda: 'Viviendas',
  'multi-unidad': 'Múltiples unidades',
  oficina: 'Oficinas',
  comercial: 'Comerciales',
}

/** `?tipo=` válido o null (un valor desconocido muestra todos). */
export function tipoDeFiltro(valor: string | string[] | undefined): Proyecto['tipo'] | null {
  const v = Array.isArray(valor) ? valor[0] : valor
  return TIPOS_PROYECTO.find((t) => t.value === v)?.value ?? null
}

/**
 * Título sin cortes feos: "Edificio residencial · 85 unidades" nunca deja el punto medio al
 * principio de una línea (espacio duro antes del punto).
 */
export function tituloSinCorte(titulo: string): string {
  return titulo.replace(/ · /g, ' · ')
}

/** Ambientes de la galería de un proyecto: opciones del CMS y rótulo en el sitio. */
export const AMBIENTES = [
  { label: 'Cocina', value: 'cocina' },
  { label: 'Living', value: 'living' },
  { label: 'Dormitorio', value: 'dormitorio' },
  { label: 'Placard', value: 'placard' },
  { label: 'Baño', value: 'bano' },
  { label: 'Oficina', value: 'oficina' },
  { label: 'Detalle', value: 'detalle' },
  { label: 'Terminación', value: 'terminacion' },
  { label: 'Instalación', value: 'instalacion' },
  { label: 'Resultado', value: 'resultado' },
] as const

export function rotuloAmbiente(ambiente: string | null | undefined): string | null {
  return AMBIENTES.find((a) => a.value === ambiente)?.label ?? null
}

/** El que sigue en el orden de /admin (vuelve al primero al final); null si es el único. */
export function proyectoSiguiente<T extends { slug?: string | null }>(
  lista: T[],
  slug: string,
): T | null {
  const i = lista.findIndex((p) => p.slug === slug)
  if (i === -1 || lista.length < 2) return null
  return lista[(i + 1) % lista.length]!
}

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
 * como conceptual o de ejemplo, o si alguna de las imágenes que se muestran no es una foto real. Se
 * muestra siempre, también con los avisos de ejemplo apagados.
 */
export function llevaAvisoIlustrativas(
  proyecto: Pick<Proyecto, 'esConceptual' | 'esPlaceholder'>,
  imagenes: (Media | number | null | undefined)[],
): boolean {
  return (
    Boolean(proyecto.esConceptual || proyecto.esPlaceholder) ||
    imagenes.some((i) => typeof i === 'object' && i !== null && NO_DOCUMENTALES.has(i.tipoOrigen))
  )
}
