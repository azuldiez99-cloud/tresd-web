import { Reveal } from '@/components/motion'
import { Media, type RatioMedia } from '@/components/ui'
import { cn } from '@/lib/cn'
import type { MediaData } from '@/lib/media'

type Pieza = { clases: string; ratio: RatioMedia; sizes: string }

/**
 * Mosaico de fotos de obra (proyecto destacado, galería de tipología): distinto del de Qué fabricamos. Desde 1024 px, piezas desfasadas
 * en vertical (8 + 4 más abajo, 4 más abajo + 7) para que se lea como recorrido de obra, no como
 * grilla. Mobile: una completa y un par, alternados. Si hay más imágenes, el patrón se repite.
 */
const MOSAICO: Pieza[] = [
  {
    clases: 'col-span-2 lg:col-span-8',
    ratio: { base: '3/2', lg: '3/2' },
    sizes: '(min-width: 64rem) 62vw, 100vw',
  },
  {
    clases: 'col-span-1 lg:col-span-4 lg:mt-32',
    ratio: '4/5',
    sizes: '(min-width: 64rem) 30vw, 50vw',
  },
  {
    clases: 'col-span-1 lg:col-span-4 lg:col-start-2 lg:mt-24',
    ratio: { base: '4/5', lg: '1/1' },
    sizes: '(min-width: 64rem) 30vw, 50vw',
  },
  {
    clases: 'col-span-2 lg:col-span-7 lg:col-start-6',
    ratio: '3/2',
    sizes: '(min-width: 64rem) 55vw, 100vw',
  },
]

/** Pieza del mosaico para la imagen i (también la usa la galería con visor de los proyectos). */
export const piezaMosaico = (i: number) => MOSAICO[i % MOSAICO.length]!

type Props = { imagenes: MediaData[]; mostrarAvisos: boolean; className?: string }

/** Clases de la grilla del mosaico. */
export const GRILLA_MOSAICO = 'grid grid-cols-2 gap-x-gutter gap-y-6 lg:grid-cols-12 lg:gap-y-10'

/** Galería P-MOSAIC: cada foto conserva su alt (no son links). */
export function MosaicoImagenes({ imagenes, mostrarAvisos, className }: Props) {
  return (
    <ul className={cn(GRILLA_MOSAICO, className)}>
      {imagenes.map((imagen, i) => {
        const { clases, ratio, sizes } = piezaMosaico(i)
        return (
          <Reveal as="li" key={`${imagen.url}-${i}`} umbral={0.2} className={cn(clases)}>
            <Media media={imagen} ratio={ratio} sizes={sizes} mostrarAviso={mostrarAvisos} />
          </Reveal>
        )
      })}
    </ul>
  )
}
