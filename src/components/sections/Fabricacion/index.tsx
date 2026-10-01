import { BotonCta } from '@/components/layout/BotonCta.client'
import { Reveal } from '@/components/motion'
import { Carril, Container, Heading, Index, Media, Section, Text } from '@/components/ui'
import { TextLink } from '@/components/ui/TextLink'
import { type CtaResuelto, resolverCta } from '@/lib/links'
import { mediaDesdeCMS, type MediaData } from '@/lib/media'

import type { Bloque, ContextoSeccion } from '../types'
import { IndiceCapacidades } from './IndiceCapacidades.client'

const ID_TITULO = 'fabricacion-titulo'
const ID_CAPACIDAD = 'capacidad'

type Capacidad = { id: string; nombre: string; frase: string | null; imagen: MediaData }

/** Nombre sobre una línea de cota (firma de marca, docs/02 §1) y la frase técnica debajo. */
function Rotulo({ capacidad, numero }: { capacidad: Capacidad; numero: number }) {
  return (
    <figcaption className="mt-4">
      <span className="cota text-medida">
        <span className="uppercase">{capacidad.nombre}</span>
      </span>
      <span className="mt-3 flex items-baseline gap-3">
        <Index numero={numero} tono="suave" />
        {capacidad.frase && <Text as="span">{capacidad.frase}</Text>}
      </span>
    </figcaption>
  )
}

/** Línea con link debajo del botón (D-050): "¿Sos carpintero? Usá nuestro taller". */
function Acceso({ texto, cta }: { texto: string | null; cta: CtaResuelto }) {
  return (
    <p className="mt-5 text-small text-fg">
      {texto && <>{texto} </>}
      <TextLink
        href={cta.href}
        nuevaPestana={cta.nuevaPestana}
        className="font-medium"
        data-tracking={cta.idTracking}
      >
        {cta.label}
      </TextLink>
    </p>
  )
}

type FabricacionProps = { bloque: Bloque<'fabricacion'>; contexto: ContextoSeccion }

/**
 * Fabricación propia (docs/06 §4.7), P-STICKY: desde 1024 px el titular, el texto y el índice de
 * capacidades quedan fijos a la izquierda mientras a la derecha se suceden las fotos del taller.
 * Mobile y tablet: la frase arriba y las capacidades en una tira horizontal (P-STRIP).
 */
export function Fabricacion({ bloque, contexto }: FabricacionProps) {
  const capacidades: Capacidad[] = (bloque.capacidades ?? []).flatMap((c, i) => {
    const imagen = mediaDesdeCMS(c.imagen)
    return imagen
      ? [{ id: c.id ?? String(i), nombre: c.nombre, frase: c.frase ?? null, imagen }]
      : []
  })
  const video = mediaDesdeCMS(bloque.video)
  const cta = resolverCta(bloque.cta, contexto.whatsapp)
  const acceso = resolverCta(bloque.acceso?.cta, contexto.whatsapp)
  const textoAcceso = bloque.acceso?.texto ?? null
  const aviso = contexto.mostrarAvisos

  return (
    <Section tituloId={ID_TITULO} id={bloque.idAncla ?? undefined} tema={bloque.tema}>
      <Container className="lg:grid lg:grid-cols-12 lg:gap-x-gutter">
        <div className="fabricacion-fija lg:col-span-5">
          <Reveal>
            <Heading as="h2" id={ID_TITULO}>
              {bloque.titular}
            </Heading>
            {bloque.texto && (
              <Text tamano="lead" className="mt-5 max-w-[40ch]">
                {bloque.texto}
              </Text>
            )}
          </Reveal>
          {/* El link va antes del índice: si la pantalla es baja, lo que queda afuera es el final
              del índice, no la acción. */}
          {(cta || acceso) && (
            <div className="mt-8 hidden lg:block">
              {cta && <BotonCta cta={cta} />}
              {acceso && <Acceso texto={textoAcceso} cta={acceso} />}
            </div>
          )}
          <div className="hidden lg:block">
            <IndiceCapacidades nombres={capacidades.map((c) => c.nombre)} idBase={ID_CAPACIDAD} />
          </div>
        </div>

        {/* Desktop: las capacidades una debajo de otra, con la foto grande. */}
        <div className="hidden lg:col-span-7 lg:col-start-6 lg:block">
          {video && (
            <Media
              media={video}
              ambiental
              ratio="3/2"
              sizes="55vw"
              mostrarAviso={aviso}
              className="mb-24"
            />
          )}
          <ol className="capacidades">
            {capacidades.map((c, i) => (
              <li key={c.id} id={`${ID_CAPACIDAD}-${i}`} data-indice={i}>
                <figure>
                  <Reveal tipo="recorte" umbral={0.2}>
                    <Media media={c.imagen} ratio="4/5" sizes="27vw" mostrarAviso={aviso} />
                  </Reveal>
                  <Rotulo capacidad={c} numero={i + 1} />
                </figure>
              </li>
            ))}
          </ol>
        </div>
      </Container>

      {/* Mobile y tablet: video (si hay), la tira de capacidades y el link al taller. */}
      <div className="lg:hidden">
        {video && (
          <Container className="mt-10">
            <Media media={video} ambiental ratio="4/5" sizes="100vw" mostrarAviso={aviso} />
          </Container>
        )}
        <Carril id="fabricacion-carril" etiqueta={bloque.titular} className="mt-10">
          {capacidades.map((c, i) => (
            <li key={c.id} className="capacidad-tira">
              <figure>
                <Media
                  media={c.imagen}
                  ratio="4/5"
                  sizes="(min-width: 48rem) 44vw, 78vw"
                  mostrarAviso={aviso}
                />
                <Rotulo capacidad={c} numero={i + 1} />
              </figure>
            </li>
          ))}
        </Carril>
        {(cta || acceso) && (
          <Container className="mt-10">
            {cta && <BotonCta cta={cta} />}
            {acceso && <Acceso texto={textoAcceso} cta={acceso} />}
          </Container>
        )}
      </div>
    </Section>
  )
}
