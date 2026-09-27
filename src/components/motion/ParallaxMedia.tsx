import { clasesRatio, Media, type MediaProps, type RatioMedia } from '@/components/ui/Media'
import { PlaceholderBadge } from '@/components/ui/PlaceholderBadge'
import { cn } from '@/lib/cn'
import { esVideo } from '@/lib/media'

import { MarcoParallax } from './MarcoParallax.client'

type ParallaxMediaProps = Omit<MediaProps, 'ratio' | 'llenar' | 'ambiental' | 'poster'> & {
  /** Obligatorio: el marco necesita un tamaño propio para recortar la imagen que se mueve. */
  ratio: RatioMedia
  /** Fracción del recorrido máximo (8 % de la altura), de 0 a 1. */
  intensidad?: number
}

/**
 * Imagen grande con parallax sutil (hero, proyecto destacado; docs/07 §3). Solo imágenes: un video
 * se muestra quieto. En mobile y con movimiento reducido es una imagen normal.
 */
export function ParallaxMedia({
  media,
  ratio,
  intensidad = 1,
  mostrarAviso = false,
  className,
  ...resto
}: ParallaxMediaProps) {
  if (esVideo(media)) {
    return (
      <Media
        media={media}
        ratio={ratio}
        mostrarAviso={mostrarAviso}
        className={className}
        {...resto}
      />
    )
  }

  const aviso = mostrarAviso && media.esPlaceholder ? <PlaceholderBadge posicion="esquina" /> : null

  return (
    <MarcoParallax
      intensidad={Math.min(1, Math.max(0, intensidad))}
      className={cn(clasesRatio(ratio), className)}
      fijo={aviso}
    >
      <Media media={media} llenar {...resto} />
    </MarcoParallax>
  )
}
