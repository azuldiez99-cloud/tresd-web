import { BotonCta } from '@/components/layout/BotonCta.client'
import { Reveal } from '@/components/motion'
import { Container, Heading, Section, Text } from '@/components/ui'
import { resolverCta } from '@/lib/links'
import { UI } from '@/lib/ui-strings'

import type { Bloque, ContextoSeccion } from '../types'

const ID_TITULO = 'zona-trabajo-titulo'

type Props = { bloque: Bloque<'zonaTrabajo'>; contexto: ContextoSeccion }

/**
 * Zona de trabajo (docs/06 §9): las localidades del global Contacto, por provincia, como una lista
 * tipográfica grande (un cartel de destinos, no un mapa decorativo). La localidad del taller va
 * marcada. Sin localidades cargadas no se muestra.
 */
export function ZonaTrabajo({ bloque, contexto }: Props) {
  const grupos = contexto.contacto?.localidades ?? []
  if (grupos.length === 0) return null
  const taller = contexto.contacto?.localidadTaller
  const cta = resolverCta(bloque.cta, contexto.whatsapp)

  return (
    <Section tituloId={ID_TITULO} id={bloque.idAncla ?? undefined} tema={bloque.tema}>
      <Container className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-gutter">
        <Reveal className="lg:col-span-4">
          <Heading as="h2" id={ID_TITULO}>
            {bloque.titular}
          </Heading>
          {bloque.texto && (
            <Text tamano="lead" className="mt-5">
              {bloque.texto}
            </Text>
          )}
          {cta && (
            <div className="mt-8">
              <BotonCta cta={cta} />
            </div>
          )}
        </Reveal>
        <div className="grid gap-y-10 lg:col-span-7 lg:col-start-6">
          {grupos.map((g) => (
            <Reveal key={g.provincia}>
              <h3 className="text-medida text-fg-muted uppercase">{g.provincia}</h3>
              <ul className="zona-lista mt-4">
                {g.localidades.map((localidad) => (
                  <li key={localidad}>
                    {localidad}
                    {localidad === taller && (
                      <span className="zona-taller text-medida">{UI.contacto.taller}</span>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}
