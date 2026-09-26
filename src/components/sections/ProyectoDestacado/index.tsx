import { BotonCta } from '@/components/layout/BotonCta.client'
import { ParallaxMedia, Reveal } from '@/components/motion'
import { Container, Heading, Section, Text } from '@/components/ui'
import { resolverCta } from '@/lib/links'
import { mediaDesdeCMS, type MediaData } from '@/lib/media'
import { llevaAvisoIlustrativas, rotuloTipo } from '@/lib/proyectos'
import { UI } from '@/lib/ui-strings'
import type { Media as MediaDoc, Proyecto } from '@/payload-types'

import { MosaicoImagenes } from '../MosaicoImagenes'
import type { Bloque, ContextoSeccion } from '../types'

const ID_TITULO = 'proyecto-destacado-titulo'

/** Ficha del proyecto: solo lo cargado; el cliente, solo si autorizó que se lo nombre. */
export function datosFicha(p: Proyecto): [string, string][] {
  const filas: [string, string | number | null | undefined][] = [
    [UI.proyecto.tipo, rotuloTipo(p.tipo)],
    [UI.proyecto.unidades, p.unidades],
    [UI.proyecto.alcance, p.alcance],
    [UI.proyecto.anio, p.anio],
    [UI.proyecto.ubicacion, p.ubicacion],
    [UI.proyecto.cliente, p.clienteAutorizado ? p.cliente : null],
  ]
  return filas.flatMap(([rotulo, valor]) =>
    valor === null || valor === undefined || valor === '' ? [] : [[rotulo, String(valor)]],
  )
}

const soloDocs = (lista: (MediaDoc | number | null | undefined)[]) =>
  lista.filter((m): m is MediaDoc => typeof m === 'object' && m !== null)

type Props = { bloque: Bloque<'proyectoDestacado'>; contexto: ContextoSeccion }

/**
 * Proyecto destacado (docs/06 §4.9): prueba de capacidad para obras. Apertura a pantalla completa,
 * titular y ficha, mosaico y los dos CTA. Si las imágenes no son fotos de la obra, el aviso
 * "Imágenes ilustrativas" va pegado a la apertura, siempre (docs/11 §4).
 */
export function ProyectoDestacado({ bloque, contexto }: Props) {
  const proyecto = typeof bloque.proyecto === 'object' ? bloque.proyecto : null
  if (!proyecto) return null

  // Las imágenes elegidas en el bloque; si no hay, la portada y la galería del proyecto.
  const elegidas = soloDocs(bloque.imagenesSeleccionadas ?? [])
  const docs = elegidas.length
    ? elegidas
    : soloDocs([proyecto.portada, ...(proyecto.galeria ?? []).map((g) => g.imagen)])
  const imagenes = docs.map(mediaDesdeCMS).filter((m): m is MediaData => m !== null)
  const [apertura, ...resto] = imagenes

  const aviso = llevaAvisoIlustrativas(proyecto, docs)
  const ficha = datosFicha(proyecto)
  const ctas = [bloque.ctaPrimario, bloque.ctaSecundario]
    .map((c) => resolverCta(c, contexto.whatsapp))
    .filter((c) => c !== null)

  return (
    <Section
      tituloId={ID_TITULO}
      id={bloque.idAncla ?? undefined}
      tema={bloque.tema}
      className={apertura ? 'pt-0' : undefined}
    >
      {apertura && (
        <figure>
          <ParallaxMedia
            media={apertura}
            ratio={{ base: '4/5', md: '3/2', lg: '21/9' }}
            sizes="100vw"
            mostrarAviso={contexto.mostrarAvisos}
          />
          {aviso && (
            <Container as="figcaption" className="mt-3 text-caption text-fg-muted">
              {contexto.avisoIlustrativas}
            </Container>
          )}
        </figure>
      )}

      <Container className="mt-12 grid gap-y-10 lg:mt-16 lg:grid-cols-12 lg:gap-x-gutter">
        <Reveal className="lg:col-span-7">
          <Heading as="h2" id={ID_TITULO}>
            {bloque.titular}
          </Heading>
          {bloque.bajada && (
            <Text tamano="lead" className="mt-5 max-w-[48ch]">
              {bloque.bajada}
            </Text>
          )}
        </Reveal>
        {ficha.length > 0 && (
          <Reveal orden={1} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <dl className="ficha-datos text-medida">
              {ficha.map(([rotulo, valor]) => (
                <div key={rotulo}>
                  <dt>{rotulo}</dt>
                  <dd>{valor}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </Container>

      {resto.length > 0 && (
        <Container>
          <MosaicoImagenes
            imagenes={resto}
            mostrarAvisos={contexto.mostrarAvisos}
            className="mt-14 lg:mt-20"
          />
        </Container>
      )}

      {ctas.length > 0 && (
        <Container className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 lg:mt-16">
          {ctas.map((cta) => (
            <BotonCta key={cta.label} cta={cta} />
          ))}
        </Container>
      )}
    </Section>
  )
}
