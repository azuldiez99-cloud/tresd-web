import type { Materiale as Placa } from '@/payload-types'

/** Tonos de placa: opciones del CMS y rótulo en el sitio (una sola fuente). */
export const TONOS = [
  { label: 'Claro', value: 'claro' },
  { label: 'Medio', value: 'medio' },
  { label: 'Oscuro', value: 'oscuro' },
] as const satisfies { label: string; value: Placa['tono'] }[]

/** Rótulo de cada tono en el filtro del catálogo ("Claros"). */
export const TONOS_PLURAL: Record<Placa['tono'], string> = {
  claro: 'Claros',
  medio: 'Medios',
  oscuro: 'Oscuros',
}

export function rotuloTono(tono: Placa['tono']): string {
  return TONOS.find((t) => t.value === tono)?.label ?? tono
}

/** "18 · 25 mm" — solo lo cargado. */
export function textoEspesores(espesores: Placa['espesores']): string | null {
  const mm = (espesores ?? []).map((e) => e.mm)
  return mm.length ? `${mm.join(' · ')} mm` : null
}
