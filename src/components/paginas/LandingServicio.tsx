import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { EncabezadoPagina } from '@/components/paginas/EncabezadoPagina'
import { RenderBlocks } from '@/components/sections/RenderBlocks'
import { JsonLd } from '@/components/seo/JsonLd'
import { mostrarAvisos } from '@/lib/ajustes'
import { contextoDeSecciones } from '@/lib/contexto'
import { getAjustes, getContacto } from '@/lib/queries/globales'
import { getPagina } from '@/lib/queries/paginas'
import { rutaPublica } from '@/lib/rutas'
import { datosDelSitio } from '@/lib/seo/datos'
import { buildMetadata } from '@/lib/seo/metadata'
import { schemaServicio } from '@/lib/seo/schemas'

// Landings por tipo de cliente (/constructoras, /arquitectos): una página del CMS con sus secciones
// y el schema `Service` (docs/08 §4). El contenido entero se edita en /admin → Páginas.

export async function metadataDeLanding(slug: string): Promise<Metadata> {
  const pagina = await getPagina(slug)
  return buildMetadata({
    ruta: rutaPublica('paginas', slug),
    meta: pagina?.meta,
    titulo: pagina?.titulo,
    descripcion: pagina?.bajada,
    noindex: pagina?.esPlaceholder ?? false,
  })
}

export async function LandingServicio({ slug }: { slug: string }) {
  const ruta = rutaPublica('paginas', slug)
  const [pagina, ajustes, contacto, sitio] = await Promise.all([
    getPagina(slug),
    getAjustes(),
    getContacto(),
    datosDelSitio(),
  ])
  if (!pagina) notFound()

  return (
    <>
      <EncabezadoPagina
        titulo={pagina.titulo}
        bajada={pagina.bajada}
        ejemplo={Boolean(pagina.esPlaceholder) && mostrarAvisos(ajustes)}
      />
      <RenderBlocks
        bloques={pagina.layout}
        contexto={{ ...contextoDeSecciones(ajustes, contacto), ruta }}
      />
      {/* Solo con contenido real (docs/08 §4). */}
      {!pagina.esPlaceholder && (
        <JsonLd
          data={[
            schemaServicio(sitio, { nombre: pagina.titulo, descripcion: pagina.bajada, ruta }),
          ]}
        />
      )}
    </>
  )
}
