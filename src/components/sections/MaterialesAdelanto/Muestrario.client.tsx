'use client'

import { type CSSProperties, useState } from 'react'

import { Reveal } from '@/components/motion'
import { Index, Media, PlaceholderBadge, Text } from '@/components/ui'
import { LinkBase } from '@/components/ui/LinkBase'
import type { MediaData } from '@/lib/media'

export type Muestra = {
  id: number
  nombre: string
  href: string
  familia: string | null
  descripcion: string | null
  /** Filas de la ficha, solo las cargadas: [rótulo, valor]. */
  datos: [string, string][]
  /** Formato de la placa: se dibuja como cota sobre la muestra ampliada. */
  formato: string | null
  textura: MediaData | null
  /** Color aproximado (#RRGGBB del CMS) mientras carga la textura. */
  color: string | null
}

type Props = { muestras: Muestra[]; mostrarAvisos: boolean; ejemplo: boolean }

const conColor = (color: string | null): CSSProperties | undefined =>
  color ? ({ '--muestra-color': color } as CSSProperties) : undefined

/**
 * Muestrario (docs/06 §4.6): grilla de muestras que llevan a la placa en el catálogo. Desde 1024 px,
 * al lado, la muestra ampliada con su ficha (P-SHEET), que cambia con el hover o el foco. Las
 * texturas grandes se montan recién cuando se piden, así no se descargan todas de entrada.
 */
export function Muestrario({ muestras, mostrarAvisos, ejemplo }: Props) {
  const [activo, setActivo] = useState(0)
  const [vistos, setVistos] = useState<ReadonlySet<number>>(() => new Set([0]))
  const actual = muestras[activo]

  const activar = (i: number) => {
    setActivo(i)
    if (!vistos.has(i)) setVistos(new Set(vistos).add(i))
  }

  return (
    <>
      <div className="lg:col-span-6 lg:col-start-7 lg:row-span-3 lg:row-start-1">
        {ejemplo && mostrarAvisos && <PlaceholderBadge className="mb-4" />}
        <Reveal as="ul" escalonado umbral={0.15} className="muestrario">
          {muestras.map((m, i) => (
            <li
              key={m.id}
              data-activo={i === activo || undefined}
              onMouseEnter={() => activar(i)}
              onFocus={() => activar(i)}
            >
              <LinkBase href={m.href} className="muestra">
                <span className="muestra-textura media-hover" style={conColor(m.color)}>
                  {m.textura && (
                    <Media
                      media={{ ...m.textura, alt: '' }}
                      llenar
                      sizes="(min-width: 64rem) 15vw, (min-width: 48rem) 22vw, 30vw"
                      mostrarAviso={false}
                    />
                  )}
                </span>
                <span className="mt-2 block text-medida text-fg-heading">
                  {m.nombre}
                  {m.familia && <span className="sr-only">,</span>}
                </span>{' '}
                {m.familia && <span className="block text-medida text-fg-muted">{m.familia}</span>}
              </LinkBase>
            </li>
          ))}
        </Reveal>
      </div>

      {actual && (
        <div className="muestra-ficha lg:col-span-5 lg:row-start-2">
          {actual.formato && (
            <p className="cota text-medida" aria-hidden="true">
              {actual.formato}
            </p>
          )}
          <div className="muestra-ampliada" style={conColor(actual.color)} aria-hidden="true">
            {muestras.map((m, i) =>
              m.textura && vistos.has(i) ? (
                <div key={m.id} data-activo={i === activo || undefined} className="muestra-capa">
                  <Media media={m.textura} llenar sizes="36vw" mostrarAviso={false} />
                </div>
              ) : null,
            )}
          </div>
          <div aria-live="polite" className="mt-5">
            <Index numero={activo + 1} total={muestras.length} />
            <p className="mt-2 text-h3 text-fg-heading">{actual.nombre}</p>
            {actual.descripcion && (
              <Text tamano="small" tono="suave" className="mt-1">
                {actual.descripcion}
              </Text>
            )}
            {actual.datos.length > 0 && (
              <dl className="muestra-datos text-medida">
                {actual.datos.map(([rotulo, valor]) => (
                  <div key={rotulo}>
                    <dt>{rotulo}</dt>
                    <dd>{valor}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      )}
    </>
  )
}
