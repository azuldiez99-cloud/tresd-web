import type { CollectionAfterChangeHook } from 'payload'

type ConSlug = { id: number; slug?: string | null; _status?: string | null }
type ColeccionConRuta = 'paginas' | 'tipologias' | 'proyectos' | 'guias'

/**
 * Si cambia el slug de un documento ya publicado, crea una redirección 301 desde la URL vieja
 * hacia el documento (docs/08 §1). Así no se rompen links ni se pierde posicionamiento.
 */
export const redirigirSlugAnterior =
  (coleccion: ColeccionConRuta, prefijo: string): CollectionAfterChangeHook =>
  async ({ doc, previousDoc, req, operation }) => {
    const nuevo = doc as ConSlug
    const previo = previousDoc as ConSlug | undefined
    if (operation !== 'update' || !previo?.slug || previo.slug === nuevo.slug) return doc
    if (previo._status !== undefined && previo._status !== 'published') return doc

    const from = `${prefijo}/${previo.slug}`
    try {
      const existentes = await req.payload.find({
        collection: 'redirects',
        where: { from: { equals: from } },
        limit: 1,
        req,
        overrideAccess: true,
      })
      if (existentes.totalDocs > 0) return doc
      await req.payload.create({
        collection: 'redirects',
        data: {
          from,
          to: { type: 'reference', reference: { relationTo: coleccion, value: nuevo.id } },
          type: '301',
        },
        req,
        overrideAccess: true,
      })
    } catch (error) {
      req.payload.logger.error({ msg: `No se pudo crear la redirección desde ${from}`, error })
    }
    return doc
  }
