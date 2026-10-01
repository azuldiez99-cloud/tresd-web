import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { AccionesEncabezado, EncabezadoPagina } from '@/components/paginas/EncabezadoPagina'
import { RenderBlocks } from '@/components/sections/RenderBlocks'
import { mostrarAvisos } from '@/lib/ajustes'
import { contextoDeSecciones } from '@/lib/contexto'
import { resolverCta } from '@/lib/links'
import { getAjustes, getContacto } from '@/lib/queries/globales'
import { getPagina, getSlugsDePaginas } from '@/lib/queries/paginas'
import { rutaPublica } from '@/lib/rutas'
import { buildMetadata } from '@/lib/seo/metadata'

type Props = { params: Promise<{ slug: string }> }

/** Páginas del CMS con ruta propia en el código: se arman distinto. */
const SLUGS_RESERVADOS = [
  'muebles-a-medida',
  'constructoras',
  'arquitectos',
  'servicio-de-taller',
  'proyectos',
  'materiales',
  'presupuesto',
  'contacto',
  'guias',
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
 * Página del CMS (Nosotros, Fabricación, la política de privacidad y las que se creen en /admin):
 * encabezado con el título y la bajada, y sus secciones en el orden cargado. Una página nueva no
 * requiere código. "Ocultar de los buscadores" (la privacidad lo trae marcado) la saca del índice
 * y del sitemap, pero deja seguir sus links.
 */
export default async function Pagina({ params }: Props) {
  const { slug } = await params
  const [pagina, ajustes, contacto] = await Promise.all([
    paginaPublica(slug),
    getAjustes(),
    getContacto(),
  ])
  if (!pagina) notFound()

  const contexto = { ...contextoDeSecciones(ajustes, contacto), ruta: rutaPublica('paginas', slug) }

  return (
    <>
      <EncabezadoPagina
        titulo={pagina.titulo}
        bajada={pagina.bajada}
        ejemplo={Boolean(pagina.esPlaceholder) && mostrarAvisos(ajustes)}
        acciones={
          <AccionesEncabezado
            cta={resolverCta(pagina.ctaEncabezado, contexto.whatsapp)}
            whatsapp={pagina.whatsappEncabezado ? contexto.whatsapp : null}
          />
        }
      />
      <RenderBlocks bloques={pagina.layout} contexto={contexto} />
    </>
  )
}
