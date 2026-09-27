import config from '@payload-config'
import { getPayload } from 'payload'

import { datosDeContacto } from '@/lib/contacto'
import { getHome } from '@/lib/queries/globales'
import { datosDelSitio } from '@/lib/seo/datos'
import { armarLlms, type EntradaLlms } from '@/lib/seo/llms'
import { entraAlSitemap, RUTAS_ESTATICAS } from '@/lib/seo/sitemap'
import { rutaPublica } from '@/lib/rutas'
import { UI } from '@/lib/ui-strings'

// Como el sitemap: se regenera con los cambios del CMS (tag de revalidación) y, por las dudas, cada hora.
export const revalidate = 3600

/** /llms.txt (docs/08 §8): la empresa y sus páginas reales, para buscadores de IA. */
export async function GET(): Promise<Response> {
  const payload = await getPayload({ config })
  const [sitio, home] = await Promise.all([datosDelSitio(), getHome()])
  const consulta = { overrideAccess: false, depth: 0, limit: 200, pagination: false } as const
  const publicado = { _status: { equals: 'published' } } as const
  const [paginas, tipologias, proyectos, guias] = await Promise.all([
    payload.find({ collection: 'paginas', where: publicado, ...consulta }),
    payload.find({ collection: 'tipologias', where: publicado, sort: '_order', ...consulta }),
    payload.find({ collection: 'proyectos', where: publicado, sort: '_order', ...consulta }),
    payload.find({ collection: 'guias', where: publicado, sort: '_order', ...consulta }),
  ])

  // Páginas del CMS: primero las de ruta fija, en el orden del sitemap; después las demás.
  const orden = RUTAS_ESTATICAS.map((r) => r.ruta)
  const entradasPaginas: EntradaLlms[] = paginas.docs
    .filter(entraAlSitemap)
    .map((p) => ({
      titulo: p.titulo,
      ruta: rutaPublica('paginas', p.slug),
      descripcion: p.meta?.description || p.bajada,
    }))
    .sort((a, b) => (orden.indexOf(a.ruta) + 1 || 99) - (orden.indexOf(b.ruta) + 1 || 99))

  const texto = armarLlms({
    base: sitio.base,
    nombre: sitio.nombre,
    descripcion: home.meta?.description || sitio.descripcion,
    contacto: datosDeContacto(sitio.contacto, false),
    secciones: [
      { titulo: UI.llms.paginas, entradas: entradasPaginas },
      {
        titulo: UI.llms.tipologias,
        entradas: tipologias.docs.filter(entraAlSitemap).map((t) => ({
          titulo: t.titular || t.nombre,
          ruta: rutaPublica('tipologias', t.slug),
          descripcion: t.meta?.description || t.resumen,
        })),
      },
      {
        titulo: UI.llms.proyectos,
        entradas: proyectos.docs.filter(entraAlSitemap).map((p) => ({
          titulo: p.titulo,
          ruta: rutaPublica('proyectos', p.slug),
          descripcion: p.meta?.description || p.resumen,
        })),
      },
      {
        titulo: UI.llms.guias,
        entradas: guias.docs.filter(entraAlSitemap).map((g) => ({
          titulo: g.titulo,
          ruta: rutaPublica('guias', g.slug),
          descripcion: g.meta?.description || g.resumen,
        })),
      },
    ],
  })

  return new Response(texto, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
}
