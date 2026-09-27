import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { EncabezadoPagina } from '@/components/paginas/EncabezadoPagina'
import { RenderBlocks } from '@/components/sections/RenderBlocks'
import { JsonLd } from '@/components/seo/JsonLd'
import { contextoDeSecciones } from '@/lib/contexto'
import { getAjustes, getContacto } from '@/lib/queries/globales'
import { getPagina } from '@/lib/queries/paginas'
import { datosDelSitio } from '@/lib/seo/datos'
import { buildMetadata } from '@/lib/seo/metadata'
import { schemaNegocioLocal } from '@/lib/seo/schemas'

/** Título, bajada, secciones y SEO: la página del CMS con este slug. Los datos, del global Contacto. */
const SLUG = 'contacto'
const RUTA = '/contacto'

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

/**
 * Contacto (docs/06 §11): sin formulario propio (D-022). Datos, mapa, zona de trabajo y el botón a
 * /presupuesto salen de las secciones de la página; el negocio local va en el schema (docs/08 §5).
 */
export default async function Contacto() {
  const [pagina, ajustes, contacto, sitio] = await Promise.all([
    getPagina(SLUG),
    getAjustes(),
    getContacto(),
    datosDelSitio(),
  ])
  if (!pagina) notFound()

  return (
    <>
      <EncabezadoPagina titulo={pagina.titulo} bajada={pagina.bajada} />
      <RenderBlocks
        bloques={pagina.layout}
        contexto={{ ...contextoDeSecciones(ajustes, contacto), ruta: RUTA }}
      />
      <JsonLd data={[schemaNegocioLocal(sitio)]} />
    </>
  )
}
