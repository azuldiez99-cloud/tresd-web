import { BotonCta } from '@/components/layout/BotonCta.client'
import { EnlaceWhatsApp } from '@/components/layout/EnlaceWhatsApp'
import { ATRIBUTO_LLAMADO_FINAL } from '@/components/layout/llamadoFinal'
import { Reveal } from '@/components/motion'
import { Container, Heading, Section, Text } from '@/components/ui'
import { resolverCta } from '@/lib/links'

import type { Bloque, ContextoSeccion } from '../types'

const ID_TITULO = 'cta-presupuesto-titulo'

type Props = { bloque: Bloque<'ctaPresupuesto'>; contexto: ContextoSeccion }

/**
 * Llamado a presupuesto (docs/06 §4.10), P-QUOTE: titular grande en Fraunces con mucho aire, un
 * botón y WhatsApp. Nada más.
 */
export function CtaPresupuesto({ bloque, contexto }: Props) {
  const cta = resolverCta(bloque.ctaPrimario, contexto.whatsapp, contexto.parametrosPresupuesto)
  const whatsapp = bloque.mostrarWhatsApp !== false ? contexto.whatsapp : null

  return (
    <Section
      tituloId={ID_TITULO}
      id={bloque.idAncla ?? undefined}
      tema={bloque.tema}
      espaciado="respiro"
    >
      <Container className="lg:grid lg:grid-cols-12 lg:gap-x-gutter">
        <div {...{ [ATRIBUTO_LLAMADO_FINAL]: '' }} className="lg:col-span-10 lg:col-start-2">
          <Reveal>
            <Heading as="h2" tamano="h1" id={ID_TITULO} className="max-w-[18ch]">
              {bloque.titular}
            </Heading>
            {bloque.texto && (
              <Text tamano="lead" className="mt-6 max-w-[48ch]">
                {bloque.texto}
              </Text>
            )}
          </Reveal>
          {(cta || whatsapp) && (
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center lg:mt-14">
              {cta && <BotonCta cta={cta} />}
              {whatsapp && <EnlaceWhatsApp href={whatsapp} />}
            </div>
          )}
        </div>
      </Container>
    </Section>
  )
}
