import { cacheado, payload } from './cache'

/** Placas marcadas como destacadas y disponibles, en el orden del catálogo (adelanto del home). */
export const getPlacasDestacadas = cacheado(
  async (limite: number) =>
    (
      await (
        await payload()
      ).find({
        collection: 'materiales',
        where: { and: [{ destacado: { equals: true } }, { disponible: { not_equals: false } }] },
        sort: '_order',
        limit: limite,
        depth: 1,
      })
    ).docs,
  'placas-destacadas',
  ['materiales', 'media'],
)
