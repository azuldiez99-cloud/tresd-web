import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { EncabezadoPagina } from '@/components/paginas/EncabezadoPagina'
import { RenderBlocks } from '@/components/sections/RenderBlocks'
import { JsonLd } from '@/components/seo/JsonLd'
import { contextoDeSecciones } from '@/lib/contexto'
import { getAjustes, getContacto } from '@/lib/queries/globales'
import { getPagina } from '@/lib/queries/paginas'
import { rutaPublica } from '@/lib/rutas'
import { datosDelSitio } from '@/lib/seo/datos'
import { buildMetadata } from '@/lib/seo/metadata'
import { schemaServicio } from '@/lib/seo/schemas'

/** La landing B2B es la página del CMS con este slug (docs/06 §6, D-020). */
const SLUG = 'constructoras'
const RUTA = rutaPublica('paginas', SLUG)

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

/** Constructoras y desarrolladoras: capacidad, caso, proceso de obra y el formulario #cotizar. */
export default async function Constructoras() {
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
      {!pagina.esPlaceholder && (
        <JsonLd
          data={[
            schemaServicio(sitio, {
              nombre: pagina.titulo,
              descripcion: pagina.bajada,
              ruta: RUTA,
            }),
          ]}
        />
      )}
    </>
  )
}
