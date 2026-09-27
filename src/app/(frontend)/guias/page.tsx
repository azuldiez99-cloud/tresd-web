import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { EncabezadoPagina } from '@/components/paginas/EncabezadoPagina'
import { ListaGuias } from '@/components/paginas/guias/ListaGuias'
import { RenderBlocks } from '@/components/sections/RenderBlocks'
import { JsonLd } from '@/components/seo/JsonLd'
import { Container, Section } from '@/components/ui'
import { contextoDeSecciones } from '@/lib/contexto'
import { getAjustes, getContacto } from '@/lib/queries/globales'
import { getGuias } from '@/lib/queries/guias'
import { getPagina } from '@/lib/queries/paginas'
import { rutaPublica } from '@/lib/rutas'
import { schemaLista } from '@/lib/seo/schemas'
import { buildMetadata } from '@/lib/seo/metadata'
import { urlDelSitio } from '@/lib/seo/sitio'
import { UI } from '@/lib/ui-strings'

/** Título, bajada, cierre y SEO: la página del CMS con este slug. El listado sale de la colección. */
const SLUG = 'guias'
const RUTA = '/guias'

export async function generateMetadata(): Promise<Metadata> {
  const pagina = await getPagina(SLUG)
  return buildMetadata({
    ruta: RUTA,
    meta: pagina?.meta,
    titulo: pagina?.titulo,
    descripcion: pagina?.bajada,
    noindex: pagina?.esPlaceholder ?? false,
  })
}

/** Guías (Paso 5.4): contenido de búsqueda de largo plazo, con lo que conviene saber antes de encargar. */
export default async function Guias() {
  const [pagina, guias, ajustes, contacto] = await Promise.all([
    getPagina(SLUG),
    getGuias(),
    getAjustes(),
    getContacto(),
  ])
  if (!pagina) notFound()

  const contexto = { ...contextoDeSecciones(ajustes, contacto), ruta: RUTA }
  const reales = guias.filter((g) => !g.esPlaceholder && g.slug)

  return (
    <>
      <EncabezadoPagina
        titulo={pagina.titulo}
        bajada={pagina.bajada}
        ejemplo={Boolean(pagina.esPlaceholder) && contexto.mostrarAvisos}
      />
      <Section tituloId={undefined} tema="crema" className="pt-0">
        <Container>
          {guias.length === 0 ? (
            <p className="text-medida text-fg-muted">{UI.guias.vacio}</p>
          ) : (
            <ListaGuias
              guias={guias}
              variante="indice"
              nivel="h2"
              mostrarAvisos={contexto.mostrarAvisos}
            />
          )}
        </Container>
      </Section>
      <RenderBlocks bloques={pagina.layout} contexto={contexto} />
      {!pagina.esPlaceholder && reales.length > 0 && (
        <JsonLd
          data={schemaLista(
            urlDelSitio(),
            reales.map((g) => ({ nombre: g.titulo, ruta: rutaPublica('guias', g.slug) })),
          )}
        />
      )}
    </>
  )
}
