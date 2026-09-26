import { BotonCta } from '@/components/layout/BotonCta.client'
import { ListaContacto } from '@/components/layout/ListaContacto'
import { Container, Heading, Media, PlaceholderBadge, Section } from '@/components/ui'
import { resolverCta } from '@/lib/links'
import { UI } from '@/lib/ui-strings'

import type { Bloque, ContextoSeccion } from '../types'

const ID_TITULO = 'contacto-titulo'

type Props = { bloque: Bloque<'contacto'>; contexto: ContextoSeccion }

/**
 * Contacto (docs/06 §4.11), P-SPLIT a escala chica: para quien ya decidió. Botón a /presupuesto
 * (sin formulario en el home, D-022), datos del global Contacto y, si hay, un mapa estático que abre
 * Google Maps (sin iframe).
 */
export function Contacto({ bloque, contexto }: Props) {
  const cta = resolverCta(bloque.cta, contexto.whatsapp)
  const datos = bloque.mostrarDatos !== false ? contexto.contacto : null
  const mapa = bloque.mostrarMapa !== false ? contexto.contacto?.mapa : null
  const avisos = contexto.mostrarAvisos

  return (
    <Section tituloId={ID_TITULO} id={bloque.idAncla ?? undefined} tema={bloque.tema}>
      <Container className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-gutter">
        <div className="lg:col-span-5">
          <Heading as="h2" id={ID_TITULO}>
            {bloque.titular}
          </Heading>
          {cta && (
            <div className="mt-8">
              <BotonCta cta={cta} />
            </div>
          )}
        </div>

        {datos && (
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-3">
            <ListaContacto
              datos={datos}
              avisos={avisos}
              zonaConLink={false}
              className="gap-x-gutter gap-y-6 text-lead"
            />
          </div>
        )}

        {mapa && (
          <a
            href={mapa.href}
            target="_blank"
            rel="noopener noreferrer"
            className="relative block lg:col-span-12"
          >
            <Media
              media={{ ...mapa.imagen, alt: '' }}
              ratio={{ base: '4/3', md: '21/9' }}
              sizes="100vw"
              className="media-hover"
            />
            {!mapa.confirmado && avisos && <PlaceholderBadge posicion="esquina" />}
            <span className="mt-3 block text-small">
              {UI.abrirMapa}
              <span aria-hidden="true"> →</span>
              <span className="sr-only"> {UI.nuevaPestana}</span>
            </span>
          </a>
        )}
      </Container>
    </Section>
  )
}
