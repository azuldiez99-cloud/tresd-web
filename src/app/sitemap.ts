import config from '@payload-config'
import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'

import { getHome } from '@/lib/queries/globales'
import {
  armarSitemap,
  COLECCIONES_EN_SITEMAP,
  type ColeccionConRuta,
  type DocSitemap,
  RUTAS_ESTATICAS,
} from '@/lib/seo/sitemap'
import { urlDelSitio } from '@/lib/seo/sitio'

// Se regenera cuando cambia un documento (src/hooks/revalidate.ts) y, por las dudas, cada hora.
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayload({ config })
  const home = await getHome()

  const docs: Partial<Record<ColeccionConRuta, DocSitemap[]>> = {}
  for (const coleccion of COLECCIONES_EN_SITEMAP) {
    const { docs: lista } = await payload.find({
      collection: coleccion,
      // Lo público: sin borradores (overrideAccess false aplica publishedOrLoggedIn sin usuario).
      overrideAccess: false,
      where: { _status: { equals: 'published' } },
      select: { slug: true, updatedAt: true, esPlaceholder: true, meta: { noIndexar: true } },
      depth: 0,
      limit: 1000,
      pagination: false,
    })
    docs[coleccion] = lista as DocSitemap[]
  }

  const estaticas = RUTAS_ESTATICAS.map((e) =>
    e.ruta === '/' ? { ...e, modificada: home.updatedAt } : e,
  )
  return armarSitemap(urlDelSitio(), estaticas, docs)
}
