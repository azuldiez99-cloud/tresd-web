import { cacheado, payload } from './cache'

// Páginas y tipologías publicadas. Con `overrideAccess: false` se aplica el acceso público
// (publishedOrLoggedIn sin usuario): un borrador nunca llega al sitio.

/** Una página del CMS por slug (hub de tipologías, nosotros, fabricación…). */
export const getPagina = cacheado(
  async (slug: string) =>
    (
      await (
        await payload()
      ).find({
        collection: 'paginas',
        where: { slug: { equals: slug } },
        overrideAccess: false,
        depth: 2,
        limit: 1,
      })
    ).docs[0] ?? null,
  'pagina',
  ['paginas', 'tipologias', 'media'],
)

/** Todas las tipologías publicadas, en el orden de /admin (para generar las 7 páginas). */
export const getTipologias = cacheado(
  async () =>
    (
      await (
        await payload()
      ).find({
        collection: 'tipologias',
        overrideAccess: false,
        sort: '_order',
        depth: 0,
        limit: 50,
        select: { slug: true, nombre: true },
      })
    ).docs,
  'tipologias',
  ['tipologias'],
)

/** Una tipología con lo que muestra su página: galería, placas, proyectos y afines. */
export const getTipologia = cacheado(
  async (slug: string) =>
    (
      await (
        await payload()
      ).find({
        collection: 'tipologias',
        where: { slug: { equals: slug } },
        overrideAccess: false,
        depth: 2,
        limit: 1,
      })
    ).docs[0] ?? null,
  'tipologia',
  ['tipologias', 'materiales', 'proyectos', 'media'],
)

/** Slugs de las páginas publicadas (para pre-renderizar la ruta genérica /[slug]). */
export const getSlugsDePaginas = cacheado(
  async () =>
    (
      await (
        await payload()
      ).find({
        collection: 'paginas',
        overrideAccess: false,
        depth: 0,
        limit: 200,
        pagination: false,
        select: { slug: true },
      })
    ).docs.flatMap((p) => (p.slug ? [p.slug] : [])),
  'slugs-paginas',
  ['paginas'],
)
