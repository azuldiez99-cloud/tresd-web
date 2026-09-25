import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

// Globals del layout (header, footer, WhatsApp). En producción se cachean con el mismo tag que
// invalida cada global al guardarse en /admin (src/hooks/revalidate.ts): un cambio se ve sin
// redeploy. También escuchan los tags de lo que enlazan (cambiar el slug de una tipología actualiza
// el menú). En desarrollo se leen siempre de la base: el seed y los scripts escriben fuera de Next
// y no pueden invalidar la caché.

const payload = () => getPayload({ config })

function cacheado<T>(fn: () => Promise<T>, clave: string, tags: string[]): () => Promise<T> {
  if (process.env.NODE_ENV === 'development') return fn
  return unstable_cache(fn, [clave], { tags })
}

export const getNavegacion = cacheado(
  async () =>
    (await payload()).findGlobal({
      slug: 'navegacion',
      depth: 2,
      // Del documento enlazado solo interesa lo necesario para el link y la imagen del submenú.
      populate: {
        paginas: { slug: true },
        proyectos: { slug: true },
        tipologias: { slug: true, nombre: true, imagenPortada: true },
      },
    }),
  'global-navegacion',
  ['navegacion', 'tipologias', 'paginas', 'proyectos', 'media'],
)

export const getFooter = cacheado(
  async () =>
    (await payload()).findGlobal({
      slug: 'footer',
      depth: 1,
      populate: { paginas: { slug: true }, proyectos: { slug: true }, tipologias: { slug: true } },
    }),
  'global-footer',
  ['footer', 'tipologias', 'paginas', 'proyectos'],
)

export const getContacto = cacheado(
  async () => (await payload()).findGlobal({ slug: 'contacto', depth: 0 }),
  'global-contacto',
  ['contacto'],
)

/** Home con sus imágenes y documentos enlazados (bloques en la Fase 2; hoy, metadata y SEO). */
export const getHome = cacheado(
  async () => (await payload()).findGlobal({ slug: 'home', depth: 2 }),
  'global-home',
  ['home', 'tipologias', 'proyectos', 'materiales', 'media'],
)

export const getAjustes = cacheado(
  async () => (await payload()).findGlobal({ slug: 'ajustes', depth: 1 }),
  'global-ajustes',
  ['ajustes', 'media'],
)
