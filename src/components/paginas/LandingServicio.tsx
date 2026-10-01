import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { AccionesEncabezado, EncabezadoPagina } from '@/components/paginas/EncabezadoPagina'
import { RenderBlocks } from '@/components/sections/RenderBlocks'
import { JsonLd } from '@/components/seo/JsonLd'
import { mostrarAvisos } from '@/lib/ajustes'
import { type MensajeWhatsApp, whatsappConMensaje } from '@/lib/contacto'
import { contextoDeSecciones } from '@/lib/contexto'
import { getAjustes, getContacto } from '@/lib/queries/globales'
import { resolverCta } from '@/lib/links'
import { getPagina } from '@/lib/queries/paginas'
import { rutaPublica } from '@/lib/rutas'
import { datosDelSitio } from '@/lib/seo/datos'
import { buildMetadata } from '@/lib/seo/metadata'
import { schemaServicio } from '@/lib/seo/schemas'

// Landings por tipo de cliente (/constructoras, /arquitectos, /servicio-de-taller): una página del
// CMS con sus secciones y el schema `Service` (docs/08 §4). El contenido entero se edita en /admin →
// Páginas.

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

type Props = {
  slug: string
  /** Mensaje de WhatsApp de Contacto para los botones de la página (el general si no se indica). */
  mensajeWhatsApp?: MensajeWhatsApp
}

export async function LandingServicio({ slug, mensajeWhatsApp }: Props) {
  const ruta = rutaPublica('paginas', slug)
  const [pagina, ajustes, contacto, sitio] = await Promise.all([
    getPagina(slug),
    getAjustes(),
    getContacto(),
    datosDelSitio(),
  ])
  if (!pagina) notFound()

  const general = contextoDeSecciones(ajustes, contacto)
  const contexto = {
    ...general,
    ruta,
    whatsapp: mensajeWhatsApp
      ? whatsappConMensaje(contacto, general.mostrarAvisos, mensajeWhatsApp)
      : general.whatsapp,
  }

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
