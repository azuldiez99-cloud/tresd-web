import type { MetadataRoute } from 'next'

import { rutaPublica } from '@/lib/rutas'

/**
 * Qué entra al sitemap (docs/08 §1): solo rutas que existen. Cada paso que construye una página
 * la suma acá; hasta entonces, un documento publicado de esa colección no tiene URL y no se lista.
 */
export const RUTAS_ESTATICAS: { ruta: string; prioridad: number }[] = [
  { ruta: '/', prioridad: 1 },
  { ruta: '/muebles-a-medida', prioridad: 0.9 },
  { ruta: '/constructoras', prioridad: 0.9 },
  { ruta: '/arquitectos', prioridad: 0.8 },
  { ruta: '/servicio-de-taller', prioridad: 0.8 },
  { ruta: '/proyectos', prioridad: 0.8 },
  { ruta: '/materiales', prioridad: 0.8 },
  { ruta: '/fabricacion', prioridad: 0.7 },
  { ruta: '/nosotros', prioridad: 0.6 },
  { ruta: '/presupuesto', prioridad: 0.9 },
  { ruta: '/contacto', prioridad: 0.8 },
  { ruta: '/guias', prioridad: 0.6 },
]

export type ColeccionConRuta = 'paginas' | 'tipologias' | 'proyectos' | 'guias'

/** Colecciones con plantilla de página construida (Paso 3.1: tipologías; 3.3: proyectos; 3.5/3.7: páginas; 5.4: guías). */
export const COLECCIONES_EN_SITEMAP: ColeccionConRuta[] = [
  'tipologias',
  'proyectos',
  'guias',
  'paginas',
]

export type DocSitemap = {
  slug?: string | null
  updatedAt: string
  _status?: 'draft' | 'published' | null
  esPlaceholder?: boolean | null
  meta?: { noIndexar?: boolean | null } | null
}

/** Un documento va al sitemap si está publicado, es real y no pidió quedar fuera de los buscadores. */
export function entraAlSitemap(doc: DocSitemap): boolean {
  return (
    Boolean(doc.slug) &&
    doc._status !== 'draft' &&
    doc.esPlaceholder !== true &&
    doc.meta?.noIndexar !== true
  )
}

export function armarSitemap(
  base: string,
  estaticas: { ruta: string; prioridad: number; modificada?: string | null }[],
  docs: Partial<Record<ColeccionConRuta, DocSitemap[]>>,
): MetadataRoute.Sitemap {
  const url = (ruta: string) => new URL(ruta, `${base}/`).href
  // Una ruta fija que muestra una página del CMS (/constructoras) sigue sus reglas: si la página es
  // de ejemplo o está fuera de los buscadores, la ruta tampoco va (sería un noindex en el sitemap).
  const paginaDeRuta = new Map(
    (docs.paginas ?? []).map((doc) => [rutaPublica('paginas', doc.slug), doc] as const),
  )
  // Una página del CMS con ruta fija aparece una sola vez: gana la entrada fija.
  const vistas = new Set<string>()
  const unaVez = (e: { url: string }) => !vistas.has(e.url) && Boolean(vistas.add(e.url))
  return [
    ...estaticas.flatMap((e) => {
      const pagina = paginaDeRuta.get(e.ruta)
      if (pagina && !entraAlSitemap(pagina)) return []
      const modificada = e.modificada ?? pagina?.updatedAt
      return [
        {
          url: url(e.ruta),
          priority: e.prioridad,
          ...(modificada ? { lastModified: new Date(modificada) } : {}),
        },
      ]
    }),
    ...(Object.entries(docs) as [ColeccionConRuta, DocSitemap[]][]).flatMap(([coleccion, lista]) =>
      lista.filter(entraAlSitemap).map((doc) => ({
        url: url(rutaPublica(coleccion, doc.slug)),
        lastModified: new Date(doc.updatedAt),
        priority: coleccion === 'paginas' || coleccion === 'guias' ? 0.6 : 0.8,
      })),
    ),
  ].filter(unaVez)
}
