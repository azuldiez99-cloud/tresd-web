import type { ReactNode } from 'react'

import { BotonCta } from '@/components/layout/BotonCta.client'
import { EnlaceWhatsApp } from '@/components/layout/EnlaceWhatsApp'
import { Container, Heading, PlaceholderBadge, Section, Text } from '@/components/ui'
import type { CtaResuelto } from '@/lib/links'
import type { Miga } from '@/lib/seo/schemas'

import { Migas } from './Migas'

type Props = {
  titulo: string
  bajada?: string | null
  migas?: Miga[]
  /** Marca "Ejemplo" si la página es de ejemplo y los avisos están activos (docs/11 §5). */
  ejemplo?: boolean
  /** Botón y WhatsApp debajo de la bajada (D-050). */
  acciones?: ReactNode
}

/** Encabezado de una página del CMS: migas, H1 (el título de la página), bajada y botones. */
export function EncabezadoPagina({ titulo, bajada, migas, ejemplo = false, acciones }: Props) {
  return (
    <Section tituloId="pagina-titulo" tema="crema" className="pb-12 lg:pb-16">
      <Container>
        {migas && <Migas migas={migas} />}
        {ejemplo && <PlaceholderBadge className="mt-6" />}
        <Heading as="h1" id="pagina-titulo" tamano="h1" className="mt-6 max-w-[16ch]">
          {titulo}
        </Heading>
        {bajada && (
          <Text tamano="lead" className="mt-6 max-w-[52ch]">
            {bajada}
          </Text>
        )}
        {acciones}
      </Container>
    </Section>
  )
}

/** "Botones del encabezado" de una página (D-050): el botón del CMS y, si se pidió, WhatsApp. */
export function AccionesEncabezado({
  cta,
  whatsapp,
}: {
  cta: CtaResuelto | null
  whatsapp: string | null
}) {
  if (!cta && !whatsapp) return null
  return (
    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
      {cta && <BotonCta cta={cta} />}
      {whatsapp && <EnlaceWhatsApp href={whatsapp} />}
    </div>
  )
}
