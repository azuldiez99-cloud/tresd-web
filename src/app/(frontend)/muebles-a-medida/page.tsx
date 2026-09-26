import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { EncabezadoPagina } from '@/components/paginas/EncabezadoPagina'
import { RenderBlocks } from '@/components/sections/RenderBlocks'
import type { BloqueHome } from '@/components/sections/types'
import { JsonLd } from '@/components/seo/JsonLd'
import { contextoDeSecciones } from '@/lib/contexto'
import { getAjustes, getContacto } from '@/lib/queries/globales'
import { getPagina, getTipologias } from '@/lib/queries/paginas'
import { rutaPublica } from '@/lib/rutas'
import { urlDelSitio } from '@/lib/seo/sitio'
import { buildMetadata } from '@/lib/seo/metadata'
import { type Miga, schemaLista, schemaMigas } from '@/lib/seo/schemas'
import { UI } from '@/lib/ui-strings'

/** El hub es la página del CMS con este slug (título, bajada, secciones y SEO editables). */
const SLUG = 'muebles-a-medida'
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

/** Hub de tipologías (docs/06 §1.2): "amoblamientos a medida" y la puerta a las 7 páginas. */
export default async function MueblesAMedida() {
  const [pagina, tipologias, ajustes, contacto] = await Promise.all([
    getPagina(SLUG),
    getTipologias(),
    getAjustes(),
    getContacto(),
  ])
  if (!pagina) notFound()

  const migas: Miga[] = [
    { nombre: UI.migaInicio, ruta: '/' },
    { nombre: pagina.titulo, ruta: RUTA },
  ]
  const base = urlDelSitio()
  const lista = tipologias.map((t) => ({
    nombre: t.nombre,
    ruta: rutaPublica('tipologias', t.slug),
  }))

  return (
    <>
      <EncabezadoPagina titulo={pagina.titulo} bajada={pagina.bajada} migas={migas} />
      <RenderBlocks
        bloques={pagina.layout as BloqueHome[] | null | undefined}
        contexto={contextoDeSecciones(ajustes, contacto)}
      />
      <JsonLd
        data={[
          schemaMigas(base, migas),
          ...(pagina.esPlaceholder ? [] : [schemaLista(base, lista)]),
        ]}
      />
    </>
  )
}
