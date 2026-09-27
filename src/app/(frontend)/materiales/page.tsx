import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { EncabezadoPagina } from '@/components/paginas/EncabezadoPagina'
import { Catalogo } from '@/components/paginas/materiales/Catalogo.client'
import { placaDeCatalogo, usosPorPlaca } from '@/components/paginas/materiales/datos'
import { RenderBlocks } from '@/components/sections/RenderBlocks'
import { Container, Section } from '@/components/ui'
import { mostrarAvisos } from '@/lib/ajustes'
import { datoVisible } from '@/lib/contacto'
import { contextoDeSecciones } from '@/lib/contexto'
import { getAjustes, getContacto } from '@/lib/queries/globales'
import { getCatalogo, getFamilias, getUsosDePlacas } from '@/lib/queries/materiales'
import { getPagina } from '@/lib/queries/paginas'
import { buildMetadata } from '@/lib/seo/metadata'

/** Título, bajada, cierre y SEO: la página del CMS con este slug. Las placas salen de la colección. */
const SLUG = 'materiales'
const RUTA = '/materiales'

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

export async function generateMetadata(): Promise<Metadata> {
  const pagina = await getPagina(SLUG)
  // Canonical a /materiales con cualquier filtro o placa abierta (sin páginas por filtro).
  return buildMetadata({
    ruta: RUTA,
    meta: pagina?.meta,
    titulo: pagina?.titulo,
    descripcion: pagina?.bajada,
    noindex: pagina?.esPlaceholder ?? false,
  })
}

/**
 * Catálogo de materiales (docs/06 §8). Se arma por pedido: el primer HTML ya viene filtrado según
 * la URL (sin JS, la barra es un formulario GET). Agregar una placa en /admin no requiere código.
 */
export default async function Materiales({ searchParams }: Props) {
  const [pagina, placas, familias, tipologias, ajustes, contacto] = await Promise.all([
    getPagina(SLUG),
    getCatalogo(),
    getFamilias(),
    getUsosDePlacas(),
    getAjustes(),
    getContacto(),
    searchParams,
  ])
  if (!pagina || !ajustes.plantillaCatalogo) notFound()

  const usos = usosPorPlaca(tipologias)
  const numero = datoVisible(contacto.whatsapp, mostrarAvisos(ajustes))
  const contexto = { ...contextoDeSecciones(ajustes, contacto), ruta: RUTA }

  return (
    <>
      <EncabezadoPagina titulo={pagina.titulo} bajada={pagina.bajada} />
      <Section tituloId={undefined} tema="crema" className="pt-0">
        <Container>
          <Catalogo
            placas={placas.map((p) => placaDeCatalogo(p, usos))}
            familias={familias.map((f) => ({
              slug: f.slug ?? String(f.id),
              nombre: f.nombre,
              descripcion: f.descripcion,
            }))}
            whatsapp={
              numero
                ? { numero: numero.texto, plantilla: contacto.mensajesWhatsApp?.material ?? null }
                : null
            }
            textos={ajustes.plantillaCatalogo}
            mostrarAvisos={contexto.mostrarAvisos}
            ruta={RUTA}
          />
        </Container>
      </Section>
      <RenderBlocks bloques={pagina.layout} contexto={contexto} />
    </>
  )
}
