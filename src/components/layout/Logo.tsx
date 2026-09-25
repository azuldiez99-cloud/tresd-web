import Image from 'next/image'

import { cn } from '@/lib/cn'
import type { MediaData } from '@/lib/media'

type LogoProps = {
  logo: MediaData | null
  /** Nombre del sitio: alt del logo y texto de respaldo si no hay logo cargado. */
  nombre: string
  /** Alto del logo (el ancho sale de su proporción). */
  className?: string
  /** Ancho máximo en px con el que se muestra, para elegir el tamaño del archivo. */
  anchoMaximo?: number
}

/** Wordmark de TRES D desde Ajustes → Logo. Sin archivo, el nombre en texto (nunca un hueco). */
export function Logo({ logo, nombre, className, anchoMaximo = 200 }: LogoProps) {
  if (!logo?.width || !logo.height) {
    return (
      <span
        className={cn(
          'block truncate text-nav font-semibold tracking-widest uppercase',
          className,
          'h-auto',
        )}
      >
        {nombre}
      </span>
    )
  }
  return (
    <Image
      src={logo.url}
      alt={nombre}
      width={logo.width}
      height={logo.height}
      sizes={`${anchoMaximo}px`}
      loading="eager"
      unoptimized={logo.mimeType === 'image/svg+xml'}
      className={cn('h-7 w-auto max-w-none', className)}
    />
  )
}
