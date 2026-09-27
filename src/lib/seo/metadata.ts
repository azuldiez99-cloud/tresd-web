import type { Metadata } from 'next'

import { mostrarAvisos } from '@/lib/ajustes'
import { mediaDesdeCMS, type MediaData } from '@/lib/media'
import { getAjustes } from '@/lib/queries/globales'
import type { Ajuste, Media as MediaDoc } from '@/payload-types'

import { sitioIndexable, urlAbsoluta } from './sitio'

/** Campo `meta` que el plugin SEO agrega a páginas, tipologías, proyectos y al home. */
export type MetaCMS = {
  title?: string | null
  description?: string | null
  image?: number | MediaDoc | null
  noIndexar?: boolean | null
} | null

export type OpcionesMetadata = {
  /** Ruta de la página (canonical y og:url): '/muebles-a-medida/cocinas'. */
  ruta: string
  /** Campo `meta` del documento: tiene prioridad sobre todo lo demás. */
  meta?: MetaCMS
  /** Título si el `meta` no tiene (el nombre del documento). Sin la plantilla. */
  titulo?: string | null
  /** El home usa su título tal cual, sin plantilla (docs/08 §2). */
  tituloAbsoluto?: boolean
  descripcion?: string | null
  /** Imagen para compartir si el `meta` no tiene (la principal del documento). */
  imagen?: MediaData | null
  /** Documentos de ejemplo, legales: fuera de los buscadores (pero se siguen sus links). */
  noindex?: boolean
  tipo?: 'website' | 'article'
}

/** Ruta de la imagen para compartir por defecto, generada con la marca (src/app/(frontend)/og). */
export const RUTA_OG = '/og'
const OG = { width: 1200, height: 630 }

type ImagenOG = { url: string; width: number; height: number; alt: string }

function imagenParaCompartir(
  candidatas: (MediaData | null | undefined)[],
  avisos: boolean,
  tituloOg: string,
): ImagenOG {
  // Una imagen de ejemplo no sale a redes con los avisos apagados (D-019).
  const imagen = candidatas.find((m) => m && (!m.esPlaceholder || avisos))
  if (imagen) {
    return {
      url: urlAbsoluta(imagen.url),
      width: imagen.width ?? OG.width,
      height: imagen.height ?? OG.height,
      alt: imagen.alt,
    }
  }
  return {
    url: urlAbsoluta(`${RUTA_OG}?${new URLSearchParams({ titulo: tituloOg })}`),
    ...OG,
    alt: tituloOg,
  }
}

/** Título final: el de la página con la plantilla de Ajustes ("%s · TRES D Amoblamientos"). */
export function componerTitulo(
  titulo: string | null | undefined,
  ajustes: Pick<Ajuste, 'nombreSitio' | 'seoPorDefecto'>,
  absoluto = false,
): string {
  const nombre = ajustes.nombreSitio ?? ''
  if (!titulo) return nombre
  if (absoluto) return titulo
  const plantilla = ajustes.seoPorDefecto?.plantillaTitulo
  return plantilla?.includes('%s') ? plantilla.replace('%s', titulo) : titulo
}

/**
 * Metadata de una página (docs/08 §2). Prioridad: campo `meta` del documento → datos del
 * documento → `ajustes.seoPorDefecto`. Canonical absoluto siempre; `noindex` fuera de producción.
 */
export async function buildMetadata(o: OpcionesMetadata): Promise<Metadata> {
  const ajustes = await getAjustes()
  const avisos = mostrarAvisos(ajustes)
  const nombre = ajustes.nombreSitio ?? ''

  const tituloPagina = o.meta?.title || o.titulo
  const title = componerTitulo(tituloPagina, ajustes, o.tituloAbsoluto)
  const description =
    o.meta?.description || o.descripcion || ajustes.seoPorDefecto?.descripcion || undefined
  const url = urlAbsoluta(o.ruta)
  const imagen = imagenParaCompartir(
    [mediaDesdeCMS(o.meta?.image), o.imagen, mediaDesdeCMS(ajustes.seoPorDefecto?.imagenOG)],
    avisos,
    tituloPagina || nombre,
  )

  const indexable = sitioIndexable() && !o.noindex && o.meta?.noIndexar !== true

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: indexable
      ? { index: true, follow: true }
      : // Fuera de producción no se sigue nada; una página noindex en producción sí deja seguir sus links.
        { index: false, follow: sitioIndexable() },
    openGraph: {
      type: o.tipo ?? 'website',
      locale: 'es_AR',
      siteName: nombre,
      title,
      description,
      url,
      images: [imagen],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imagen.url],
    },
  }
}
