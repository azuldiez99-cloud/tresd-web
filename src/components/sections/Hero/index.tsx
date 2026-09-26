import { Fragment } from 'react'

import { BotonCta } from '@/components/layout/BotonCta.client'
import { ATRIBUTO_SOBRE_IMAGEN, type TonoSobreImagen } from '@/components/layout/sobreImagen'
import { Container, Media, PlaceholderBadge, Text, TextLink } from '@/components/ui'
import { resolverCta } from '@/lib/links'
import { mediaDesdeCMS } from '@/lib/media'

import type { Bloque, ContextoSeccion } from '../types'

const ID_TITULO = 'hero-titulo'

type HeroProps = { bloque: Bloque<'hero'>; contexto: ContextoSeccion }

/**
 * Hero del home (docs/06 §4.1, D-031). Mobile: la foto arriba ocupa el alto que deja el texto, así
 * el CTA siempre entra en la primera pantalla. Desde tablet: foto a pantalla completa bajo el header
 * transparente y el texto en una placa del color de la sección, abajo a la izquierda, legible con
 * cualquier foto. Movimiento: la foto se asienta (1.06 → 1) y el titular sube por líneas.
 */
export function Hero({ bloque, contexto }: HeroProps) {
  const media = mediaDesdeCMS(bloque.media)
  const poster = mediaDesdeCMS(bloque.poster)
  const cta = resolverCta(bloque.ctaPrimario, contexto.whatsapp)
  const b2b = resolverCta(bloque.accesoB2B?.cta, contexto.whatsapp)
  const tono: TonoSobreImagen = bloque.tonoHeader ?? 'claro'
  const aviso = contexto.mostrarAvisos && (media?.esPlaceholder ?? false)

  return (
    <section
      id={bloque.idAncla ?? undefined}
      aria-labelledby={ID_TITULO}
      data-theme={bloque.tema ?? 'crema'}
      {...(media ? { [ATRIBUTO_SOBRE_IMAGEN]: tono } : {})}
      className="hero"
    >
      {media && (
        <div className="hero-media">
          <div className="hero-imagen">
            <Media
              media={media}
              poster={poster ?? undefined}
              ambiental
              llenar
              priority
              sizes="100vw"
            />
          </div>
          {tono === 'claro' && <div className="hero-sombra" aria-hidden="true" />}
          {/* Desde tablet la foto empieza bajo el header: la marca baja para no quedar tapada. */}
          {aviso && (
            <PlaceholderBadge
              posicion="esquina"
              className="md:top-[calc(var(--header-h)+0.75rem)]"
            />
          )}
        </div>
      )}

      <Container className="hero-cuerpo">
        <div className="hero-placa">
          {/* Siete palabras en la escala H1 (hasta 88 px) son 5 líneas y tapan la foto: el titular
              usa la escala H2 (32 → 60 px), que las deja en 3 (D-031). */}
          {/* El nombre accesible va en aria-label y no en una copia oculta: el texto del H1 queda una
              sola vez para los buscadores, y el lector no lee palabra por palabra (D-039). */}
          <h1 id={ID_TITULO} className="text-h2" aria-label={bloque.titular}>
            {/* Cada palabra en su máscara; como suben juntas, se lee como líneas que suben. */}
            <span aria-hidden="true" className="hero-titular">
              {bloque.titular.split(/\s+/).map((palabra, i) => (
                <Fragment key={i}>
                  <span className="hero-mascara">
                    <span>{palabra}</span>
                  </span>{' '}
                </Fragment>
              ))}
            </span>
          </h1>
          {bloque.bajada && (
            <Text tamano="lead" className="mt-4 md:mt-6">
              {bloque.bajada}
            </Text>
          )}
          {cta && (
            <div className="mt-6 md:mt-8">
              <BotonCta cta={cta} anchoCompleto />
            </div>
          )}
          {b2b && (
            <p className="mt-5 text-small text-fg">
              {bloque.accesoB2B?.texto && <>{bloque.accesoB2B.texto} </>}
              <TextLink
                href={b2b.href}
                nuevaPestana={b2b.nuevaPestana}
                className="font-medium"
                data-tracking={b2b.idTracking}
              >
                {b2b.label}
              </TextLink>
            </p>
          )}
        </div>
      </Container>
    </section>
  )
}
