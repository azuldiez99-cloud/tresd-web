import { BotonCta } from '@/components/layout/BotonCta.client'
import { EnlaceWhatsApp } from '@/components/layout/EnlaceWhatsApp'
import { Container, Heading, Media, Section, Text } from '@/components/ui'
import type { CtaResuelto } from '@/lib/links'
import type { MediaData } from '@/lib/media'
import type { Fondo } from '@/lib/ritmo'
import type { Miga } from '@/lib/seo/schemas'

import { Migas } from '../Migas'

type Props = {
  titulo: string
  resumen: string | null
  imagen: MediaData | null
  cta: CtaResuelto | null
  whatsapp: string | null
  migas: Miga[]
  tema: Fondo
  mostrarAvisos: boolean
}

/**
 * Encabezado de tipología (docs/06 §5): migas, H1 con la búsqueda natural ("Cocinas a medida"),
 * bajada, CTA contextual + WhatsApp y la foto de la tipología. Mobile: el texto primero y el CTA a
 * la vista; la foto debajo. Desde 1024 px, texto en 5 columnas y foto en 7 que sangra a la derecha.
 */
export function Encabezado({
  titulo,
  resumen,
  imagen,
  cta,
  whatsapp,
  migas,
  tema,
  mostrarAvisos,
}: Props) {
  return (
    <Section tituloId="tipologia-titulo" tema={tema} className="pt-8 lg:pt-12">
      <Container className="grid gap-y-10 lg:grid-cols-12 lg:items-end lg:gap-x-gutter">
        <div className="lg:col-span-5 lg:pb-8">
          <Migas migas={migas} />
          <Heading as="h1" id="tipologia-titulo" tamano="h1" className="mt-6">
            {titulo}
          </Heading>
          {resumen && (
            <Text tamano="lead" className="mt-6 max-w-[42ch]">
              {resumen}
            </Text>
          )}
          {(cta || whatsapp) && (
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              {cta && <BotonCta cta={cta} />}
              {whatsapp && <EnlaceWhatsApp href={whatsapp} />}
            </div>
          )}
        </div>
        {imagen && (
          <div className="lg:col-span-7 lg:-mr-margin">
            <Media
              media={imagen}
              ratio={{ base: '4/3', lg: '4/5' }}
              sizes="(min-width: 64rem) 60vw, 100vw"
              priority
              mostrarAviso={mostrarAvisos}
            />
          </div>
        )}
      </Container>
    </Section>
  )
}
