import { Eyebrow, Heading, Text } from '@/components/ui'
import { idDeLinea, type LineaCatalogo } from '@/lib/catalogo'
import { UI } from '@/lib/ui-strings'

import { TexturaAccordion } from './TexturaAccordion.client'

type Props = {
  linea: LineaCatalogo
  /** La primera línea de la página carga sus texturas enseguida. */
  prioridad?: boolean
  onAbrir: (slug: string) => void
}

/** Una línea del catálogo: "LÍNEA" + nombre en cobre, su bajada y la franja de texturas (D-048). */
export function LineaSection({ linea, prioridad, onAbrir }: Props) {
  const id = idDeLinea(linea.slug)
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="linea-seccion">
      <Eyebrow>{UI.catalogo.linea}</Eyebrow>
      <Heading as="h2" id={`${id}-titulo`} className="mt-2 text-accent-text">
        {linea.nombre}
      </Heading>
      {linea.bajada && <Text className="mt-3 max-w-[56ch] text-fg-muted">{linea.bajada}</Text>}
      <div className="mt-8">
        <TexturaAccordion
          placas={linea.placas}
          etiqueta={`${UI.catalogo.linea} ${linea.nombre}`}
          prioridad={prioridad}
          onAbrir={onAbrir}
        />
      </div>
    </section>
  )
}
