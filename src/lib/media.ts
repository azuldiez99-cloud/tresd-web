import type { Media as MediaDoc } from '@/payload-types'

/** Lo mínimo que un componente necesita de un archivo de la biblioteca (docs/04 §2). */
export type MediaData = {
  url: string
  alt: string
  width?: number
  height?: number
  mimeType?: string
  blurDataURL?: string
  /** Punto focal en % (0–100), para que los recortes mobile/desktop funcionen (docs/11 §1). */
  focalX?: number
  focalY?: number
  esPlaceholder?: boolean
}

/** El alt "decorativa" del CMS (ver campo `alt` de Media) se traduce a `alt=""`. */
const ALT_DECORATIVO = /^decorativa\.?$/i

/**
 * Payload devuelve URLs absolutas con el `serverURL` (http://localhost:3000/api/media/file/…).
 * Los archivos propios se piden por ruta relativa: next/image los permite (`localPatterns` en
 * next.config) y no depende del dominio. Un almacenamiento externo conserva su URL absoluta.
 */
export function urlDeArchivo(url: string): string {
  const { pathname, search } = new URL(url, 'http://relativa.local')
  return pathname.startsWith('/api/media/file/') ? `${pathname}${search}` : url
}

/**
 * Convierte un documento de `media` (o una relación sin poblar) en `MediaData`.
 * Devuelve `null` si no hay archivo utilizable: quien llama decide no renderizar (docs/04 §10).
 */
export function mediaDesdeCMS(doc: MediaDoc | number | null | undefined): MediaData | null {
  if (!doc || typeof doc === 'number' || !doc.url) return null
  return {
    url: urlDeArchivo(doc.url),
    alt: ALT_DECORATIVO.test(doc.alt.trim()) ? '' : doc.alt,
    width: doc.width ?? undefined,
    height: doc.height ?? undefined,
    mimeType: doc.mimeType ?? undefined,
    blurDataURL: doc.blurDataURL ?? undefined,
    focalX: doc.focalX ?? undefined,
    focalY: doc.focalY ?? undefined,
    esPlaceholder: doc.esPlaceholder ?? false,
  }
}

export const esVideo = (media: Pick<MediaData, 'mimeType'>) =>
  media.mimeType?.startsWith('video/') ?? false
