import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ATRIBUTO_LLAMADO_FINAL } from '@/components/layout/llamadoFinal'
import { ListaContacto } from '@/components/layout/ListaContacto'
import { EncabezadoPagina } from '@/components/paginas/EncabezadoPagina'
import { FormularioPresupuesto } from '@/components/paginas/presupuesto/FormularioPresupuesto.client'
import { RenderBlocks } from '@/components/sections/RenderBlocks'
import { Container, formatearIndice, Heading, Section, Text } from '@/components/ui'
import { contextoDeSecciones } from '@/lib/contexto'
import { enviarPresupuesto } from '@/lib/forms/acciones'
import { getAjustes, getContacto, getHome } from '@/lib/queries/globales'
import { getPagina, getTipologias } from '@/lib/queries/paginas'
import { rutaPublica } from '@/lib/rutas'
import { buildMetadata } from '@/lib/seo/metadata'

/** Título, bajada y SEO: la página del CMS con este slug. */
const SLUG = 'presupuesto'
const RUTA = '/presupuesto'

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

const primero = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? ''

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
 * Presupuesto (docs/06 §11, docs/09 §4.1): el único formulario general. Llega con la tipología y
 * el origen en la URL (`?tipologia=cocinas&origen=/muebles-a-medida/cocinas`) y los precarga.
 * Al lado, qué pasa después (los pasos del Proceso del home) y los datos de contacto.
 */
export default async function Presupuesto({ searchParams }: Props) {
  const [pagina, tipologias, ajustes, contacto, home, params] = await Promise.all([
    getPagina(SLUG),
    getTipologias(),
    getAjustes(),
    getContacto(),
    getHome(),
    searchParams,
  ])
  if (!pagina) notFound()

  const contexto = { ...contextoDeSecciones(ajustes, contacto), ruta: RUTA }
  const t = ajustes.textosFormulario
  const tipologia = tipologias.find((x) => x.slug === primero(params.tipologia))
  // El origen es una ruta del sitio; cualquier otra cosa se descarta.
  const origen = primero(params.origen)
  const proceso = home.layout?.find((b) => b.blockType === 'proceso' && !b.oculto)
  // Después de enviar empieza el paso 2: el primero ("nos contás") es este formulario.
  const pasos = proceso?.blockType === 'proceso' ? (proceso.pasos ?? []).slice(1, 4) : []

  return (
    <>
      <EncabezadoPagina titulo={pagina.titulo} bajada={pagina.bajada} />
      <Section tituloId={undefined} tema="crema" className="pt-0">
        <Container className="grid gap-y-14 lg:grid-cols-12 lg:gap-x-gutter">
          {/* El formulario es el cierre de la página: el footer no repite su llamado. */}
          <div {...{ [ATRIBUTO_LLAMADO_FINAL]: '' }} className="lg:col-span-7">
            <FormularioPresupuesto
              accion={enviarPresupuesto}
              tipologias={tipologias.map((x) => ({ id: x.id, nombre: x.nombre }))}
              preseleccion={tipologia ? [String(tipologia.id)] : []}
              textos={{
                exito: t?.exito ?? '',
                queSigue: t?.queSigue ?? null,
                error: t?.error ?? null,
              }}
              whatsapp={contexto.whatsapp}
              privacidad={rutaPublica('paginas', 'politica-de-privacidad')}
              origen={
                origen.startsWith('/') && !origen.startsWith('//') ? origen.slice(0, 200) : RUTA
              }
              claveTurnstile={process.env.TURNSTILE_SITE_KEY || null}
            />
          </div>
          <aside className="grid content-start gap-y-12 lg:col-span-4 lg:col-start-9">
            {pasos.length > 0 && t?.tituloPasos && (
              <div>
                <Heading as="h2" tamano="h4">
                  {t.tituloPasos}
                </Heading>
                <ol className="mt-5 grid gap-y-5">
                  {pasos.map((p, i) => (
                    <li key={p.id ?? i} className="border-t border-border pt-4">
                      <span className="text-medida text-fg-muted" aria-hidden="true">
                        {formatearIndice(i + 1)}
                      </span>
                      <p className="mt-1 text-fg-heading">{p.titulo}</p>
                      {p.frase && (
                        <Text tamano="small" tono="suave" className="mt-1">
                          {p.frase}
                        </Text>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {contexto.contacto && t?.tituloContacto && (
              <div>
                <Heading as="h2" tamano="h4">
                  {t.tituloContacto}
                </Heading>
                <ListaContacto
                  datos={contexto.contacto}
                  avisos={contexto.mostrarAvisos}
                  className="mt-5 sm:grid-cols-1"
                />
              </div>
            )}
          </aside>
        </Container>
      </Section>
      <RenderBlocks bloques={pagina.layout} contexto={contexto} />
    </>
  )
}
