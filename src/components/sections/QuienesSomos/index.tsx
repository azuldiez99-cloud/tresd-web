import { BotonCta } from '@/components/layout/BotonCta.client'
import { Reveal } from '@/components/motion'
import { Container, Eyebrow, Heading, Index, Media, Section, Text } from '@/components/ui'
import { resolverCta } from '@/lib/links'
import { mediaDesdeCMS, type MediaData } from '@/lib/media'

import type { Bloque, ContextoSeccion } from '../types'

const ID_TITULO = 'quienes-somos-titulo'

type QuienesSomosProps = { bloque: Bloque<'quienesSomos'>; contexto: ContextoSeccion }

/**
 * Quiénes somos (docs/06 §4.2): fabricante con oficio, en hechos. `P-SPLIT` desfasado: texto en 5
 * columnas y fotos en 7, superpuestas en dos planos (principal + detalle, y una tercera opcional).
 * Mobile: el texto y, debajo, la principal y el detalle en fila. Puntos numerados, sin íconos.
 */
export function QuienesSomos({ bloque, contexto }: QuienesSomosProps) {
  const [principal, detalle, tercera] = (bloque.imagenes ?? [])
    .map(mediaDesdeCMS)
    .filter((m): m is MediaData => m !== null)
  const puntos = bloque.puntos ?? []
  const cta = resolverCta(bloque.cta, contexto.whatsapp)
  const aviso = contexto.mostrarAvisos

  return (
    <Section tituloId={ID_TITULO} id={bloque.idAncla ?? undefined} tema={bloque.tema}>
      <Container className="grid gap-y-14 lg:grid-cols-12 lg:gap-x-gutter">
        <Reveal className="lg:col-span-5 lg:pt-24">
          {bloque.eyebrow && <Eyebrow tono="acento">{bloque.eyebrow}</Eyebrow>}
          <Heading as="h2" id={ID_TITULO} className="mt-4">
            {bloque.titular}
          </Heading>
          {bloque.texto && (
            <Text tamano="lead" className="mt-6">
              {bloque.texto}
            </Text>
          )}
          {puntos.length > 0 && (
            <ol className="mt-10 grid gap-x-gutter gap-y-6 sm:grid-cols-2">
              {puntos.map((punto, i) => (
                <li key={punto.id ?? i} className="border-t border-border pt-4">
                  {/* El cobre de la sección ya es el eyebrow: la numeración va en tono suave. */}
                  <Index numero={i + 1} tono="suave" />
                  <Heading as="h3" tamano="h4" className="mt-2">
                    {punto.titulo}
                  </Heading>
                  {punto.frase && (
                    <Text tamano="small" tono="suave" className="mt-1">
                      {punto.frase}
                    </Text>
                  )}
                </li>
              ))}
            </ol>
          )}
          {cta && (
            <div className="mt-10">
              <BotonCta cta={cta} />
            </div>
          )}
        </Reveal>

        {principal && (
          <div className="qs-fotos lg:col-span-7 lg:col-start-6">
            <Reveal tipo="recorte" className="qs-principal">
              <Media
                media={principal}
                ratio="4/5"
                sizes="(min-width: 64rem) 42vw, 60vw"
                mostrarAviso={aviso}
              />
            </Reveal>
            {detalle && (
              <Reveal tipo="fundido" orden={1} className="qs-detalle">
                <Media
                  media={detalle}
                  ratio="1/1"
                  sizes="(min-width: 64rem) 22vw, 40vw"
                  mostrarAviso={aviso}
                />
              </Reveal>
            )}
            {tercera && (
              <Reveal tipo="fundido" orden={2} className="qs-tercera">
                {/* En mobile no se muestra (la fila es principal + detalle, docs/06 §4.2). */}
                <Media
                  media={tercera}
                  ratio={{ base: '4/5', md: '3/2', lg: '4/5' }}
                  sizes="(min-width: 64rem) 15vw, 100vw"
                  mostrarAviso={aviso}
                />
              </Reveal>
            )}
          </div>
        )}
      </Container>
    </Section>
  )
}
