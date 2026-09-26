import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { EncabezadoPagina } from '@/components/paginas/EncabezadoPagina'
import { RenderBlocks } from '@/components/sections/RenderBlocks'
import { contextoDeSecciones } from '@/lib/contexto'
import { getAjustes, getContacto } from '@/lib/queries/globales'
import { getPagina, getSlugsDePaginas } from '@/lib/queries/paginas'
import { rutaPublica } from '@/lib/rutas'
import { buildMetadata } from '@/lib/seo/metadata'

type Props = { params: Promise<{ slug: string }> }

/**
 * Páginas del CMS con ruta propia en el código (se arman distinto) o que todavía no se publican:
 * la política de privacidad llega con las legales (Paso 3.7, `noindex`).
 */
const SLUGS_RESERVADOS = [
  'muebles-a-medida',
  'constructoras',
  'proyectos',
  'materiales',
  'presupuesto',
  'contacto',
  'politica-de-privacidad',
]

export const dynamicParams = true

export async function generateStaticParams() {
  return (await getSlugsDePaginas())
    .filter((slug) => !SLUGS_RESERVADOS.includes(slug))
    .map((slug) => ({ slug }))
}

const paginaPublica = async (slug: string) =>
  SLUGS_RESERVADOS.includes(slug) ? null : getPagina(slug)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const pagina = await paginaPublica(slug)
  if (!pagina) return {}
  return buildMetadata({
    ruta: rutaPublica('paginas', pagina.slug),
    meta: pagina.meta,
    titulo: pagina.titulo,
    descripcion: pagina.bajada,
    noindex: pagina.esPlaceholder ?? false,
  })
}

/**
 * Página del CMS (Nosotros, Fabricación y las que se creen en /admin): encabezado con el título y
 * la bajada, y sus secciones en el orden cargado. Una página nueva no requiere código.
 */
export default async function Pagina({ params }: Props) {
  const { slug } = await params
  const [pagina, ajustes, contacto] = await Promise.all([
    paginaPublica(slug),
    getAjustes(),
    getContacto(),
  ])
  if (!pagina) notFound()

  return (
    <>
      <EncabezadoPagina titulo={pagina.titulo} bajada={pagina.bajada} />
      <RenderBlocks
        bloques={pagina.layout}
        contexto={{ ...contextoDeSecciones(ajustes, contacto), ruta: rutaPublica('paginas', slug) }}
      />
    </>
  )
}
