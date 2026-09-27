import type { Ajuste } from '@/payload-types'

/** Marcas de contenido de ejemplo visibles (docs/11 §5). Se apaga en Ajustes antes de lanzar. */
export function mostrarAvisos(ajustes: Pick<Ajuste, 'flags'>): boolean {
  return ajustes.flags?.mostrarAvisosPlaceholder !== false
}
