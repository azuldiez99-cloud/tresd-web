import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { EncabezadoPagina } from '@/components/paginas/EncabezadoPagina'
import { Listado } from '@/components/paginas/proyectos/Listado'
import { RenderBlocks } from '@/components/sections/RenderBlocks'
import { JsonLd } from '@/components/seo/JsonLd'
import { contextoDeSecciones } from '@/lib/contexto'
import { tipoDeFiltro } from '@/lib/proyectos'
import { getAjustes, getContacto } from '@/lib/queries/globales'
import { getPagina } from '@/lib/queries/paginas'
import { getProyectos } from '@/lib/queries/proyectos'
import { rutaPublica } from '@/lib/rutas'
import { schemaLista } from '@/lib/seo/schemas'
import { buildMetadata } from '@/lib/seo/metadata'
import { urlDelSitio } from '@/lib/seo/sitio'

/** Título, bajada, cierre y SEO: la página del CMS con este slug. El listado sale de la colección. */
const SLUG = 'proyectos'
const RUTA = '/proyectos'

type Props = { searchParams: Promise<{ tipo?: string | string[] }> }

export async function generateMetadata(): Promise<Metadata> {
  const pagina = await getPagina(SLUG)
  // Canonical a /proyectos también con ?tipo= (sin páginas por filtro, docs/06 §1.2).
  return buildMetadata({
    ruta: RUTA,
    meta: pagina?.meta,
    titulo: pagina?.titulo,
    descripcion: pagina?.bajada,
    noindex: pagina?.esPlaceholder ?? false,
  })
}

/** Proyectos (docs/06 §7): prueba de capacidad, filtrable por tipo con el estado en la URL. */
export default async function Proyectos({ searchParams }: Props) {
  const [pagina, proyectos, ajustes, contacto, { tipo }] = await Promise.all([
    getPagina(SLUG),
    getProyectos(),
    getAjustes(),
    getContacto(),
    searchParams,
  ])
  if (!pagina) notFound()

  const contexto = { ...contextoDeSecciones(ajustes, contacto), ruta: RUTA }
  const reales = proyectos.filter((p) => !p.esPlaceholder && p.slug)

  return (
    <>
      <EncabezadoPagina titulo={pagina.titulo} bajada={pagina.bajada} />
      <Listado
        proyectos={proyectos}
        tipo={tipoDeFiltro(tipo)}
        ruta={RUTA}
        mostrarAvisos={contexto.mostrarAvisos}
        avisoIlustrativas={contexto.avisoIlustrativas}
      />
      <RenderBlocks bloques={pagina.layout} contexto={contexto} />
      {!pagina.esPlaceholder && reales.length > 0 && (
        <JsonLd
          data={schemaLista(
            urlDelSitio(),
            reales.map((p) => ({ nombre: p.titulo, ruta: rutaPublica('proyectos', p.slug) })),
          )}
        />
      )}
    </>
  )
}
