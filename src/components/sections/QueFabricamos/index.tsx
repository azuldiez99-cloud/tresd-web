import { BotonCta } from '@/components/layout/BotonCta.client'
import { Reveal } from '@/components/motion'
import { Carril, Container, Heading, Media, type RatioMedia, Section } from '@/components/ui'
import { LinkBase } from '@/components/ui/LinkBase'
import { cn } from '@/lib/cn'
import { resolverCta } from '@/lib/links'
import { mediaDesdeCMS, type MediaData } from '@/lib/media'
import { rutaPublica } from '@/lib/rutas'
import type { Tipologia } from '@/payload-types'
import { UI } from '@/lib/ui-strings'

import type { Bloque, ContextoSeccion } from '../types'

const ID_TITULO = 'que-fabricamos-titulo'

type Pieza = { columnas: string; ratio: RatioMedia; sizes: string }

/**
 * Mosaico editorial (docs/06 §4.5): tamaños distintos, nunca 8 tarjetas iguales. Mobile y tablet:
 * imagen completa y pares, alternados. Desde 1024 px: filas 7+5, 4+4+4 con proporciones distintas y
 * 5+7. Si hay más de siete tipologías, el patrón se repite desde la segunda fila.
 */
const MOSAICO: Pieza[] = [
  {
    columnas: 'col-span-2 lg:col-span-7',
    ratio: { base: '3/2', lg: '4/3' },
    sizes: '(min-width: 64rem) 55vw, 100vw',
  },
  {
    columnas: 'col-span-1 lg:col-span-5',
    ratio: '4/5',
    sizes: '(min-width: 64rem) 40vw, 50vw',
  },
  {
    columnas: 'col-span-1 lg:col-span-4',
    ratio: { base: '4/5', lg: '1/1' },
    sizes: '(min-width: 64rem) 32vw, 50vw',
  },
  {
    columnas: 'col-span-2 lg:col-span-4',
    ratio: { base: '3/2', lg: '4/5' },
    sizes: '(min-width: 64rem) 32vw, 100vw',
  },
  {
    columnas: 'col-span-1 lg:col-span-4',
    ratio: { base: '4/5', lg: '1/1' },
    sizes: '(min-width: 64rem) 32vw, 50vw',
  },
  {
    columnas: 'col-span-1 lg:col-span-5',
    ratio: '4/5',
    sizes: '(min-width: 64rem) 40vw, 50vw',
  },
  {
    columnas: 'col-span-2 lg:col-span-7',
    ratio: { base: '3/2', lg: '4/3' },
    sizes: '(min-width: 64rem) 55vw, 100vw',
  },
]

const pieza = (i: number): Pieza => MOSAICO[i < MOSAICO.length ? i : 2 + ((i - 2) % 5)]!

export type Tarjeta = {
  id: string | number
  nombre: string
  href: string
  imagen: MediaData | null
}

/** La imagen dentro del link es decorativa: el nombre ya dice adónde lleva. */
const decorativa = (m: MediaData): MediaData => ({ ...m, alt: '' })

export function TarjetaTipologia({
  tarjeta,
  ratio,
  sizes,
  aviso,
}: {
  tarjeta: Tarjeta
  ratio: RatioMedia
  sizes: string
  aviso: boolean
}) {
  return (
    <LinkBase href={tarjeta.href} className="tipologia">
      {tarjeta.imagen && (
        <Media
          media={decorativa(tarjeta.imagen)}
          ratio={ratio}
          sizes={sizes}
          mostrarAviso={aviso}
          className="media-hover"
        />
      )}
      <span className="mt-3 flex items-baseline justify-between gap-4">
        <span className="text-h4 text-fg-heading">{tarjeta.nombre}</span>
        <span aria-hidden="true" className="tipologia-ver text-small">
          {UI.ver} →
        </span>
      </span>
    </LinkBase>
  )
}

type QueFabricamosProps = { bloque: Bloque<'queFabricamos'>; contexto: ContextoSeccion }

/**
 * Qué fabricamos (docs/06 §4.5): la amplitud del taller y la puerta a las páginas de tipología.
 * Cierra con "Obras de múltiples unidades" → /constructoras (D-020), en una banda propia.
 */
export function QueFabricamos({ bloque, contexto }: QueFabricamosProps) {
  const tarjetas: Tarjeta[] = (bloque.tipologias ?? [])
    .filter((t): t is Tipologia => typeof t === 'object' && Boolean(t.slug))
    .map((t) => ({
      id: t.id,
      nombre: t.nombre,
      href: rutaPublica('tipologias', t.slug!),
      imagen: mediaDesdeCMS(t.imagenPortada),
    }))
  const cta = resolverCta(bloque.cta, contexto.whatsapp)
  const obras = bloque.tarjetaObras?.titulo ? bloque.tarjetaObras : null
  const ctaObras = obras ? resolverCta(obras.cta, contexto.whatsapp) : null
  const imagenObras = obras ? mediaDesdeCMS(obras.imagen) : null
  const aviso = contexto.mostrarAvisos

  return (
    <Section tituloId={ID_TITULO} id={bloque.idAncla ?? undefined} tema={bloque.tema}>
      <Container className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
        <Heading as="h2" id={ID_TITULO}>
          {bloque.titular}
        </Heading>
        {cta && <BotonCta cta={cta} />}
      </Container>

      {bloque.variante === 'tira' ? (
        <Carril id="que-fabricamos-carril" etiqueta={bloque.titular} className="mt-10 lg:mt-14">
          {tarjetas.map((t) => (
            <li key={t.id} className="tipologia-tira">
              <TarjetaTipologia
                tarjeta={t}
                ratio="4/5"
                sizes="(min-width: 64rem) 24vw, 70vw"
                aviso={aviso}
              />
            </li>
          ))}
        </Carril>
      ) : (
        <Container>
          <ul className="mt-10 grid grid-cols-2 gap-x-gutter gap-y-10 lg:mt-14 lg:grid-cols-12 lg:gap-y-16">
            {tarjetas.map((t, i) => {
              const { columnas, ratio, sizes } = pieza(i)
              return (
                <Reveal as="li" key={t.id} className={cn(columnas)} umbral={0.2}>
                  <TarjetaTipologia tarjeta={t} ratio={ratio} sizes={sizes} aviso={aviso} />
                </Reveal>
              )
            })}
          </ul>
        </Container>
      )}

      {obras && ctaObras && (
        <Container className="mt-14 lg:mt-20">
          <div className="grid lg:grid-cols-12">
            {imagenObras && (
              <Media
                media={imagenObras}
                ratio={{ base: '3/2', lg: '16/9' }}
                sizes="(min-width: 64rem) 58vw, 100vw"
                mostrarAviso={aviso}
                className="lg:col-span-7"
              />
            )}
            <div
              data-theme="carbon"
              className="flex flex-col justify-end gap-6 p-6 md:p-10 lg:col-span-5"
            >
              <Heading as="h3" tamano="h2">
                {obras.titulo}
              </Heading>
              <div>
                <BotonCta cta={ctaObras} />
              </div>
            </div>
          </div>
        </Container>
      )}
    </Section>
  )
}
