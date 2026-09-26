import { BotonCta } from '@/components/layout/BotonCta.client'
import { Preguntas } from '@/components/paginas/tipologia/Secciones'
import { ParallaxMedia, Reveal } from '@/components/motion'
import { Container, Heading, Media, RichText, Section } from '@/components/ui'
import { cn } from '@/lib/cn'
import { resolverCta } from '@/lib/links'
import { mediaDesdeCMS, type MediaData } from '@/lib/media'
import { UI } from '@/lib/ui-strings'
import type { Media as MediaDoc } from '@/payload-types'

import { MosaicoImagenes } from '../MosaicoImagenes'
import type { Bloque, ContextoSeccion } from '../types'

// Bloques genéricos (docs/05 §5): páginas, tipologías y relato de proyectos. Cada uno es una
// sección con su fondo; los que no tienen titular no se nombran como región.

type Props<
  T extends 'textoRico' | 'cita' | 'imagenCompleta' | 'galeria' | 'split' | 'preguntasFrecuentes',
> = { bloque: Bloque<T>; contexto: ContextoSeccion }

/** Id estable para el título de un bloque (puede haber varios del mismo tipo en la página). */
const idTitulo = (tipo: string, id: string | null | undefined) => `${tipo}-${id ?? 'titulo'}`

/** Texto del editor en una columna de lectura, corrida hacia la derecha como en una revista. */
export function TextoRico({ bloque }: Props<'textoRico'>) {
  return (
    <Section tituloId={undefined} id={bloque.idAncla ?? undefined} tema={bloque.tema}>
      <Container className="lg:grid lg:grid-cols-12 lg:gap-x-gutter">
        <Reveal className="lg:col-span-7 lg:col-start-3">
          <RichText data={bloque.contenido} className="texto-relato" />
        </Reveal>
      </Container>
    </Section>
  )
}

/** Frase destacada: grande, en la serif, sin comillas decorativas. */
export function Cita({ bloque }: Props<'cita'>) {
  return (
    <Section tituloId={undefined} id={bloque.idAncla ?? undefined} tema={bloque.tema}>
      <Container>
        <Reveal as="figure" className="max-w-[28ch] lg:ml-[calc(100%/12)]">
          <blockquote className="text-h2 text-fg-heading">
            <p>{bloque.frase}</p>
          </blockquote>
          {bloque.autor && (
            <figcaption className="mt-6 text-medida text-fg-muted">{bloque.autor}</figcaption>
          )}
        </Reveal>
      </Container>
    </Section>
  )
}

/** Imagen a sangre con parallax sutil y epígrafe opcional. */
export function ImagenCompleta({ bloque, contexto }: Props<'imagenCompleta'>) {
  const imagen = mediaDesdeCMS(bloque.imagen)
  if (!imagen) return null
  return (
    <Section
      tituloId={undefined}
      id={bloque.idAncla ?? undefined}
      tema={bloque.tema}
      espaciado="galeria"
    >
      <figure>
        <ParallaxMedia
          media={imagen}
          ratio={{ base: '4/5', md: '3/2', lg: '21/9' }}
          sizes="100vw"
          mostrarAviso={contexto.mostrarAvisos}
        />
        {bloque.epigrafe && (
          <Container as="figcaption" className="mt-3 text-caption text-fg-muted">
            {bloque.epigrafe}
          </Container>
        )}
      </figure>
    </Section>
  )
}

/** Galería P-MOSAIC con titular opcional. */
export function Galeria({ bloque, contexto }: Props<'galeria'>) {
  const imagenes = (bloque.imagenes ?? [])
    .map((m) => mediaDesdeCMS(m as MediaDoc | number))
    .filter((m): m is MediaData => m !== null)
  if (imagenes.length === 0) return null
  const id = bloque.titular ? idTitulo('galeria', bloque.id) : undefined
  return (
    <Section tituloId={id} id={bloque.idAncla ?? undefined} tema={bloque.tema}>
      <Container>
        {bloque.titular && (
          <Heading as="h2" id={id}>
            {bloque.titular}
          </Heading>
        )}
        <MosaicoImagenes
          imagenes={imagenes}
          mostrarAvisos={contexto.mostrarAvisos}
          className={cn(bloque.titular && 'mt-10 lg:mt-14')}
        />
      </Container>
    </Section>
  )
}

/** Texto + imagen, con la imagen del lado que elija el editor (desde 1024 px). */
export function Split({ bloque, contexto }: Props<'split'>) {
  const imagen = mediaDesdeCMS(bloque.imagen)
  const cta = resolverCta(bloque.cta, contexto.whatsapp, contexto.parametrosPresupuesto)
  const izquierda = bloque.imagenA === 'izquierda'
  const id = idTitulo('split', bloque.id)
  return (
    <Section tituloId={id} id={bloque.idAncla ?? undefined} tema={bloque.tema}>
      <Container className="grid gap-y-10 lg:grid-cols-12 lg:items-center lg:gap-x-gutter">
        <Reveal
          className={cn(
            'lg:col-span-5',
            izquierda ? 'lg:order-2 lg:col-start-8' : 'lg:col-start-1',
          )}
        >
          <Heading as="h2" id={id}>
            {bloque.titular}
          </Heading>
          <RichText data={bloque.texto} nivelBase="h3" className="mt-6" />
          {cta && <BotonCta cta={cta} className="mt-8" />}
        </Reveal>
        {imagen && (
          <Reveal
            orden={1}
            className={cn('lg:col-span-6', izquierda ? 'lg:order-1' : 'lg:col-start-7')}
          >
            <Media
              media={imagen}
              ratio={{ base: '4/5', lg: '4/5' }}
              sizes="(min-width: 64rem) 46vw, 100vw"
              mostrarAviso={contexto.mostrarAvisos}
            />
          </Reveal>
        )}
      </Container>
    </Section>
  )
}

/** Preguntas frecuentes en <details> (el FAQPage lo agrega la página, solo con contenido real). */
export function PreguntasFrecuentes({ bloque }: Props<'preguntasFrecuentes'>) {
  const preguntas = bloque.preguntas ?? []
  if (preguntas.length === 0) return null
  return (
    <Preguntas
      id={idTitulo('preguntas', bloque.id)}
      titulo={bloque.titular || UI.preguntasFrecuentes}
      tema={bloque.tema ?? 'crema'}
      preguntas={preguntas}
    />
  )
}
