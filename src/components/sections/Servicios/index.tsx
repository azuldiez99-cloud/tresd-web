import { Container, Heading, Section } from '@/components/ui'
import { resolverCta } from '@/lib/links'
import { mediaDesdeCMS } from '@/lib/media'

import type { Bloque, ContextoSeccion } from '../types'
import { IndiceServicios, type ItemServicio } from './IndiceServicios.client'

const ID_TITULO = 'servicios-titulo'

type ServiciosProps = { bloque: Bloque<'servicios'>; contexto: ContextoSeccion }

/**
 * Servicios por tipo de cliente (docs/06 §4.3): que cada visitante se reconozca y encuentre su
 * camino. `P-INDEX` a gran escala; en desktop, la imagen del ítem con hover o foco aparece en una
 * columna fija a la derecha. Nada de cuatro cards con ícono.
 */
export function Servicios({ bloque, contexto }: ServiciosProps) {
  const items: ItemServicio[] = (bloque.items ?? []).map((item, i) => ({
    id: item.id ?? String(i),
    titulo: item.titulo,
    frase: item.frase ?? null,
    imagen: mediaDesdeCMS(item.imagen),
    cta: resolverCta(item.cta, contexto.whatsapp),
  }))

  return (
    <Section tituloId={ID_TITULO} id={bloque.idAncla ?? undefined} tema={bloque.tema}>
      <Container>
        <Heading as="h2" id={ID_TITULO} className="max-w-[18ch]">
          {bloque.titular}
        </Heading>
        <IndiceServicios items={items} mostrarAvisos={contexto.mostrarAvisos} />
      </Container>
    </Section>
  )
}
