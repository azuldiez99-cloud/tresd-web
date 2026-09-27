import { Container, Heading, PlaceholderBadge, Section, Text } from '@/components/ui'
import type { Miga } from '@/lib/seo/schemas'

import { Migas } from './Migas'

type Props = {
  titulo: string
  bajada?: string | null
  migas?: Miga[]
  /** Marca "Ejemplo" si la página es de ejemplo y los avisos están activos (docs/11 §5). */
  ejemplo?: boolean
}

/** Encabezado de una página del CMS: migas, H1 (el título de la página) y bajada. */
export function EncabezadoPagina({ titulo, bajada, migas, ejemplo = false }: Props) {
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
      </Container>
    </Section>
  )
}
