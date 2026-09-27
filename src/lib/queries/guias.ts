import type { Guia } from '@/payload-types'

import { cacheado, payload } from './cache'

// Guías publicadas (Paso 5.4). Con `overrideAccess: false` un borrador nunca llega al sitio.

/** Lo que muestra una guía en un listado (/guias, "Otras guías", la página de una tipología). */
export type GuiaListado = Pick<
  Guia,
  'id' | 'titulo' | 'slug' | 'resumen' | 'portada' | 'contenido' | 'esPlaceholder'
>

const CAMPOS_LISTADO = {
  titulo: true,
  slug: true,
  resumen: true,
  portada: true,
  // Para calcular los minutos de lectura.
  contenido: true,
  esPlaceholder: true,
} as const

/** Todas, en el orden de /admin. */
export const getGuias = cacheado(
  async (): Promise<GuiaListado[]> =>
    (
      await (
        await payload()
      ).find({
        collection: 'guias',
        overrideAccess: false,
        sort: '_order',
        depth: 1,
        limit: 200,
        pagination: false,
        select: CAMPOS_LISTADO,
      })
    ).docs,
  'guias',
  ['guias', 'media'],
)

/** Una guía con sus imágenes, links internos y tipologías relacionadas. */
export const getGuia = cacheado(
  async (slug: string) =>
    (
      await (
        await payload()
      ).find({
        collection: 'guias',
        where: { slug: { equals: slug } },
        overrideAccess: false,
        depth: 2,
        limit: 1,
      })
    ).docs[0] ?? null,
  'guia',
  ['guias', 'tipologias', 'media'],
)

/** Las guías relacionadas con una tipología (se listan en su página). */
export const getGuiasDeTipologia = cacheado(
  async (tipologiaId: number): Promise<GuiaListado[]> =>
    (
      await (
        await payload()
      ).find({
        collection: 'guias',
        where: { tipologiasRelacionadas: { in: [tipologiaId] } },
        overrideAccess: false,
        sort: '_order',
        depth: 0,
        limit: 3,
        pagination: false,
        select: CAMPOS_LISTADO,
      })
    ).docs,
  'guias-de-tipologia',
  ['guias'],
)
