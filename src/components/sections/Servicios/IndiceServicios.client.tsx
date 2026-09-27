'use client'

import { usePathname } from 'next/navigation'
import { useState } from 'react'

import { hrefPresupuesto } from '@/components/layout/BotonCta.client'
import { Reveal } from '@/components/motion'
import { Heading, Index, Media, Text } from '@/components/ui'
import { LinkBase } from '@/components/ui/LinkBase'
import type { CtaResuelto } from '@/lib/links'
import type { MediaData } from '@/lib/media'

export type ItemServicio = {
  id: string
  titulo: string
  frase: string | null
  imagen: MediaData | null
  cta: CtaResuelto | null
}

type Props = { items: ItemServicio[]; mostrarAvisos: boolean }

/**
 * Lista de servicios con la imagen asociada (docs/07 §3). El ítem activo cambia con el hover o con
 * el foco de teclado, nunca solo con el mouse; al salir de la lista queda el último, sin parpadeo.
 * Toda la fila es el link; su nombre accesible es el texto del CTA.
 */
export function IndiceServicios({ items, mostrarAvisos }: Props) {
  const [activo, setActivo] = useState(0)
  const ruta = usePathname()

  const destino = (cta: CtaResuelto) =>
    cta.accion === 'presupuesto' ? hrefPresupuesto(cta.href, ruta) : cta.href

  return (
    <div className="mt-10 lg:mt-16 lg:grid lg:grid-cols-12 lg:gap-x-gutter">
      <Reveal as="ol" escalonado className="lg:col-span-7">
        {items.map((item, i) => (
          <li
            key={item.id}
            data-activo={i === activo || undefined}
            onMouseEnter={() => setActivo(i)}
            onFocus={() => setActivo(i)}
            className="servicio"
          >
            <Index numero={i + 1} tono="suave" className="servicio-numero" />
            <div className="min-w-0">
              <Heading as="h3" tamano="h2" className="servicio-titulo">
                {item.titulo}
              </Heading>
              {item.frase && (
                <Text className="mt-2 max-w-[42ch]" tono="suave">
                  {item.frase}
                </Text>
              )}
              {item.cta && (
                <LinkBase
                  href={destino(item.cta)}
                  nuevaPestana={item.cta.nuevaPestana}
                  data-tracking={item.cta.idTracking}
                  className="servicio-link"
                >
                  {item.cta.label}
                  <span aria-hidden="true" className="servicio-flecha">
                    →
                  </span>
                </LinkBase>
              )}
            </div>
            {/* Mobile y tablet: miniatura dentro de la fila. */}
            {item.imagen && (
              <Media
                media={item.imagen}
                ratio="4/5"
                sizes="6rem"
                mostrarAviso={false}
                className="servicio-miniatura"
              />
            )}
          </li>
        ))}
      </Reveal>

      {/* Desktop: la imagen del ítem activo, fija mientras se recorre la lista. */}
      <div className="servicio-visor" aria-hidden="true">
        {items.map((item, i) =>
          item.imagen ? (
            <div key={item.id} data-activo={i === activo || undefined} className="servicio-imagen">
              <Media media={item.imagen} llenar sizes="34vw" mostrarAviso={mostrarAvisos} />
            </div>
          ) : null,
        )}
      </div>
    </div>
  )
}
