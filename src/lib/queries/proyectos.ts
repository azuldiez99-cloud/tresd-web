import { cacheado, payload } from './cache'

// Proyectos publicados (docs/06 §7). Con `overrideAccess: false` un borrador nunca llega al sitio.

/** Todos, en el orden de /admin, con lo que muestra el listado (portada incluida). */
export const getProyectos = cacheado(
  async () =>
    (
      await (
        await payload()
      ).find({
        collection: 'proyectos',
        overrideAccess: false,
        sort: '_order',
        depth: 1,
        limit: 200,
        pagination: false,
        select: {
          titulo: true,
          slug: true,
          tipo: true,
          unidades: true,
          alcance: true,
          portada: true,
          esConceptual: true,
          esPlaceholder: true,
        },
      })
    ).docs,
  'proyectos',
  ['proyectos', 'media'],
)

/** Un proyecto con su galería, relato, placas y tipologías. */
export const getProyecto = cacheado(
  async (slug: string) =>
    (
      await (
        await payload()
      ).find({
        collection: 'proyectos',
        where: { slug: { equals: slug } },
        overrideAccess: false,
        depth: 2,
        limit: 1,
      })
    ).docs[0] ?? null,
  'proyecto',
  ['proyectos', 'tipologias', 'materiales', 'media'],
)
