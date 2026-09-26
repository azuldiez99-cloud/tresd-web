import { BotonCta } from '@/components/layout/BotonCta.client'
import { Reveal } from '@/components/motion'
import { Container, Heading, Media, PlaceholderBadge, Section, Text } from '@/components/ui'
import { LinkBase } from '@/components/ui/LinkBase'
import { resolverCta } from '@/lib/links'
import { mediaDesdeCMS } from '@/lib/media'
import { datosProyecto } from '@/lib/proyectos'
import { rutaPublica } from '@/lib/rutas'
import type { Proyecto } from '@/payload-types'

import type { Bloque, ContextoSeccion } from '../types'
import { CarrilProyectos } from './CarrilProyectos.client'

const ID_TITULO = 'experiencia-titulo'
const ID_CARRIL = 'experiencia-carril'

type ExperienciaProps = { bloque: Bloque<'experiencia'>; contexto: ContextoSeccion }

/**
 * Experiencia / proyectos (docs/06 §4.4): capacidad demostrada, sobre todo multi-unidad. `P-STRIP`:
 * tira horizontal de fotos grandes con scroll nativo (swipe, rueda con Shift, teclado) y botones.
 * El proyecto de múltiples unidades va más ancho. Cifras solo si están cargadas (confirmadas).
 */
export function Experiencia({ bloque, contexto }: ExperienciaProps) {
  const proyectos = (bloque.proyectos ?? []).filter((p): p is Proyecto => typeof p === 'object')
  const cifras = bloque.cifras ?? []
  const cta = resolverCta(bloque.cta, contexto.whatsapp)

  return (
    <Section tituloId={ID_TITULO} id={bloque.idAncla ?? undefined} tema={bloque.tema}>
      <Container className="grid gap-y-10 lg:grid-cols-12 lg:items-end lg:gap-x-gutter">
        <Reveal className="lg:col-span-6">
          <Heading as="h2" id={ID_TITULO}>
            {bloque.titular}
          </Heading>
          {bloque.texto && (
            <Text tamano="lead" className="mt-6">
              {bloque.texto}
            </Text>
          )}
        </Reveal>
        {cifras.length > 0 && (
          <dl className="flex flex-wrap gap-x-12 gap-y-6 lg:col-span-5 lg:col-start-8">
            {cifras.map((cifra, i) => (
              <div key={cifra.id ?? i} className="flex flex-col-reverse gap-2">
                <dt className="max-w-[20ch] text-small text-fg-muted">{cifra.descripcion}</dt>
                <dd className="text-h1 text-fg-heading">{cifra.valor}</dd>
              </div>
            ))}
          </dl>
        )}
      </Container>

      <CarrilProyectos id={ID_CARRIL} etiqueta={bloque.titular} className="mt-12 lg:mt-16">
        {proyectos.map((proyecto) => {
          const portada = mediaDesdeCMS(proyecto.portada)
          const ancho = proyecto.tipo === 'multi-unidad'
          return (
            <li key={proyecto.id} className="proyecto" data-ancho={ancho || undefined}>
              <div className="proyecto-imagen">
                {portada && (
                  <Media
                    media={portada}
                    llenar
                    sizes={
                      ancho ? '(min-width: 64rem) 50vw, 80vw' : '(min-width: 64rem) 28vw, 80vw'
                    }
                  />
                )}
                {contexto.mostrarAvisos && proyecto.esPlaceholder && (
                  <PlaceholderBadge posicion="esquina" />
                )}
              </div>
              <p className="mt-4 text-medida text-fg-muted">{datosProyecto(proyecto)}</p>
              <h3 className="mt-2 text-h3">
                <LinkBase
                  href={rutaPublica('proyectos', proyecto.slug ?? '')}
                  className="proyecto-link"
                >
                  {proyecto.titulo}
                </LinkBase>
              </h3>
              {proyecto.alcance && (
                <Text tamano="small" tono="suave" className="mt-1">
                  {proyecto.alcance}
                </Text>
              )}
              {/* Honestidad visual (docs/11 §4): siempre, también con los avisos apagados. */}
              {proyecto.esConceptual && (
                <p className="mt-3 text-caption text-fg-muted">{contexto.avisoIlustrativas}</p>
              )}
            </li>
          )
        })}
      </CarrilProyectos>

      {cta && (
        <Container className="mt-10">
          <BotonCta cta={cta} />
        </Container>
      )}
    </Section>
  )
}
