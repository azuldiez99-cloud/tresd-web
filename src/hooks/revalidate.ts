import { revalidatePath, revalidateTag } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  PayloadRequest,
} from 'payload'

/**
 * Revalidación bajo demanda (docs/05 §7): editar en /admin actualiza el sitio sin redeploy.
 * Cada colección o global declara qué tags y rutas afecta.
 */

type Objetivo = { tags?: string[]; paths?: string[]; layout?: boolean }
type Doc = { slug?: string | null; _status?: string | null } | null | undefined

/** Fuera de Next (seed, CLI) no hay caché que revalidar: se omite sin romper. */
function revalidar(objetivo: Objetivo, req: PayloadRequest): void {
  if (req.context?.disableRevalidate) return
  try {
    for (const tag of objetivo.tags ?? []) revalidateTag(tag, 'max')
    for (const path of objetivo.paths ?? []) revalidatePath(path)
    if (objetivo.layout) revalidatePath('/', 'layout')
  } catch (error) {
    req.payload.logger.debug({ msg: 'Revalidación omitida (fuera de Next)', error })
  }
}

/** Solo interesa revalidar si el documento está o estuvo publicado. */
function afectaAlSitio(doc: Doc, previo: Doc): boolean {
  const publicado = (d: Doc) => !d || d._status === undefined || d._status === 'published'
  return publicado(doc) || publicado(previo)
}

/** El sitemap y /llms.txt listan documentos: publicar, despublicar o renombrar uno los cambia (docs/08 §1 y §8). */
const conSitemap = (o: Objetivo): Objetivo => ({
  ...o,
  paths: [...(o.paths ?? []), '/sitemap.xml', '/llms.txt'],
})

export function revalidarColeccion(destino: (doc: Doc) => Objetivo): {
  afterChange: CollectionAfterChangeHook
  afterDelete: CollectionAfterDeleteHook
} {
  return {
    afterChange: ({ doc, previousDoc, req }) => {
      if (afectaAlSitio(doc as Doc, previousDoc as Doc)) {
        revalidar(conSitemap(destino(doc as Doc)), req)
        const slugPrevio = (previousDoc as Doc)?.slug
        if (slugPrevio && slugPrevio !== (doc as Doc)?.slug)
          revalidar(destino(previousDoc as Doc), req)
      }
      return doc
    },
    afterDelete: ({ doc, req }) => {
      revalidar(conSitemap(destino(doc as Doc)), req)
      return doc
    },
  }
}

export function revalidarGlobal(objetivo: Objetivo): GlobalAfterChangeHook {
  return ({ doc, req }) => {
    revalidar(objetivo, req)
    return doc
  }
}
