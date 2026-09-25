import Image from 'next/image'
import type { CSSProperties } from 'react'

import { cn } from '@/lib/cn'
import { esVideo, type MediaData } from '@/lib/media'

import { MediaVideo } from './MediaVideo.client'
import { PlaceholderBadge } from './PlaceholderBadge'

export type Ratio = '16/9' | '3/2' | '4/3' | '1/1' | '4/5' | '3/4' | '21/9'

/** Clases literales para que Tailwind las genere (no se pueden armar con template strings). */
const RATIOS: Record<'base' | 'md' | 'lg', Record<Ratio, string>> = {
  base: {
    '16/9': 'aspect-16/9',
    '3/2': 'aspect-3/2',
    '4/3': 'aspect-4/3',
    '1/1': 'aspect-square',
    '4/5': 'aspect-4/5',
    '3/4': 'aspect-3/4',
    '21/9': 'aspect-21/9',
  },
  md: {
    '16/9': 'md:aspect-16/9',
    '3/2': 'md:aspect-3/2',
    '4/3': 'md:aspect-4/3',
    '1/1': 'md:aspect-square',
    '4/5': 'md:aspect-4/5',
    '3/4': 'md:aspect-3/4',
    '21/9': 'md:aspect-21/9',
  },
  lg: {
    '16/9': 'lg:aspect-16/9',
    '3/2': 'lg:aspect-3/2',
    '4/3': 'lg:aspect-4/3',
    '1/1': 'lg:aspect-square',
    '4/5': 'lg:aspect-4/5',
    '3/4': 'lg:aspect-3/4',
    '21/9': 'lg:aspect-21/9',
  },
}

/** Una proporción fija, o una por breakpoint (p. ej. 4:5 en mobile y 16:9 desde tablet). */
export type RatioMedia = Ratio | { base: Ratio; md?: Ratio; lg?: Ratio }

export function clasesRatio(ratio: RatioMedia): string {
  const r = typeof ratio === 'string' ? { base: ratio } : ratio
  return cn(RATIOS.base[r.base], r.md && RATIOS.md[r.md], r.lg && RATIOS.lg[r.lg])
}

export type MediaProps = {
  media: MediaData
  /** Obligatorio y realista por breakpoint: "(min-width: 64rem) 58vw, 100vw" (docs/04 §6). */
  sizes: string
  /** Caja con proporción fija (evita CLS) y recorte según el punto focal. Sin ratio: proporción natural. */
  ratio?: RatioMedia
  /** Ocupa toda la caja del contenedor, que define el tamaño (p. ej. la capa de ParallaxMedia). */
  llenar?: boolean
  /** Solo la imagen LCP de la página (el hero). */
  priority?: boolean
  /** Video ambiental: sin sonido, en loop, con botón de pausa. Si no, video con controles. */
  ambiental?: boolean
  /** Imagen de portada del video (obligatoria para videos, docs/04 §6). */
  poster?: MediaData
  /** Muestra la marca "Ejemplo" si el archivo es placeholder (ajuste `mostrarAvisosPlaceholder`). */
  mostrarAviso?: boolean
  className?: string
}

/**
 * Imagen (next/image: AVIF/WebP, lazy, blur) o video, siempre con espacio reservado para no mover
 * el layout mientras carga.
 */
export function Media({
  media,
  sizes,
  ratio,
  llenar = false,
  priority = false,
  ambiental = false,
  poster,
  mostrarAviso = false,
  className,
}: MediaProps) {
  const aviso = mostrarAviso && media.esPlaceholder ? <PlaceholderBadge posicion="esquina" /> : null
  const posicion: CSSProperties | undefined =
    media.focalX !== undefined && media.focalY !== undefined
      ? { objectPosition: `${media.focalX}% ${media.focalY}%` }
      : undefined

  const caja = (r: RatioMedia | undefined) =>
    cn('relative overflow-hidden', llenar ? 'h-full w-full' : r && clasesRatio(r), className)

  if (esVideo(media)) {
    return (
      <div className={caja(ratio)}>
        <MediaVideo
          src={media.url}
          tipo={media.mimeType}
          poster={poster?.url}
          etiqueta={media.alt}
          ambiental={ambiental}
          ancho={media.width}
          alto={media.height}
          llenar={llenar || ratio !== undefined}
          estilo={posicion}
        />
        {aviso}
      </div>
    )
  }

  // SVG: se sirve tal cual (next/image no optimiza vectores).
  const comunes = {
    src: media.url,
    sizes,
    // Next 16: `priority` quedó obsoleto; la imagen LCP se precarga y se pide con prioridad alta.
    preload: priority,
    fetchPriority: priority ? ('high' as const) : undefined,
    unoptimized: media.mimeType === 'image/svg+xml',
    placeholder: media.blurDataURL ? ('blur' as const) : ('empty' as const),
    blurDataURL: media.blurDataURL,
  }

  // Sin dimensiones conocidas (algunos SVG) no hay proporción natural: se usa una caja 3:2.
  const ratioFinal = ratio ?? (media.width && media.height ? undefined : '3/2')

  if (llenar || ratioFinal || !media.width || !media.height) {
    return (
      <div className={caja(ratioFinal ?? '3/2')}>
        <Image {...comunes} alt={media.alt} fill className="object-cover" style={posicion} />
        {aviso}
      </div>
    )
  }

  return (
    <div className={cn('relative', className)}>
      <Image
        {...comunes}
        alt={media.alt}
        width={media.width}
        height={media.height}
        className="h-auto w-full"
      />
      {aviso}
    </div>
  )
}
