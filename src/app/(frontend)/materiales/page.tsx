import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

import { EncabezadoPagina } from '@/components/paginas/EncabezadoPagina'
import {
  CatalogoLineas,
  CatalogoLineasVista,
} from '@/components/paginas/materiales/CatalogoLineas.client'
import { placaDeCatalogo, usosPorPlaca } from '@/components/paginas/materiales/datos'
import { RenderBlocks } from '@/components/sections/RenderBlocks'
import { Container, Section } from '@/components/ui'
import { mostrarAvisos } from '@/lib/ajustes'
import { agruparPorLinea } from '@/lib/catalogo'
import { datoVisible } from '@/lib/contacto'
import { contextoDeSecciones } from '@/lib/contexto'
import { getAjustes, getContacto } from '@/lib/queries/globales'
import { getCatalogo, getLineas, getUsosDePlacas } from '@/lib/queries/materiales'
import { getPagina } from '@/lib/queries/paginas'
import { rutaPublica } from '@/lib/rutas'
import { buildMetadata } from '@/lib/seo/metadata'

/** Título, bajada, cierre y SEO: la página del CMS con este slug. Las placas salen de la colección. */
const SLUG = 'materiales'
const RUTA = '/materiales'
/** "Pedir corte en este material" (D-050) lleva al formulario de esta página, si existe. */
const SLUG_TALLER = 'servicio-de-taller'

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
 * Catálogo de materiales por línea (docs/06 §8, D-048). Página estática: `?placa=` abre la ficha al
 * hidratar (ver el `<Suspense>`). Agregar una placa o una línea en /admin no requiere código.
 */
export default async function Materiales() {
  const [pagina, taller, placas, lineas, tipologias, ajustes, contacto] = await Promise.all([
    getPagina(SLUG),
    getPagina(SLUG_TALLER),
    getCatalogo(),
    getLineas(),
    getUsosDePlacas(),
    getAjustes(),
    getContacto(),
  ])
  if (!pagina || !ajustes.plantillaCatalogo) notFound()

  const usos = usosPorPlaca(tipologias)
  const numero = datoVisible(contacto.whatsapp, mostrarAvisos(ajustes))
  const contexto = { ...contextoDeSecciones(ajustes, contacto), ruta: RUTA }
  const catalogo = {
    lineas: agruparPorLinea(
      lineas.map((l) => ({
        slug: l.slug ?? String(l.id),
        nombre: l.nombre,
        bajada: l.bajada,
      })),
      placas.map((p) => placaDeCatalogo(p, usos)),
    ),
    whatsapp: numero
      ? { numero: numero.texto, plantilla: contacto.mensajesWhatsApp?.material ?? null }
      : null,
    textos: ajustes.plantillaCatalogo,
    mostrarAvisos: contexto.mostrarAvisos,
    ruta: RUTA,
    rutaTaller: taller ? rutaPublica('paginas', taller.slug) : null,
  }

  return (
    <>
      <EncabezadoPagina titulo={pagina.titulo} bajada={pagina.bajada} />
      <Section tituloId={undefined} tema="crema" className="pt-0">
        <Container>
          {/* `?placa=` se lee en el cliente; el HTML estático trae el catálogo con la ficha cerrada. */}
          <Suspense fallback={<CatalogoLineasVista {...catalogo} slug={null} />}>
            <CatalogoLineas {...catalogo} />
          </Suspense>
        </Container>
      </Section>
      <RenderBlocks bloques={pagina.layout} contexto={contexto} />
    </>
  )
}
