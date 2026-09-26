import { cacheado, payload } from './cache'

// Globals del layout (header, footer, WhatsApp) y del home, cacheados por tag (ver cache.ts).
// También escuchan los tags de lo que enlazan (cambiar el slug de una tipología actualiza el menú).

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
  async () => (await payload()).findGlobal({ slug: 'contacto', depth: 1 }),
  'global-contacto',
  ['contacto', 'media'],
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
