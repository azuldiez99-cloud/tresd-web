import type { Proyecto } from '@/payload-types'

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
