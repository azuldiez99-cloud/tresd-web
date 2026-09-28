'use client'

import { type CSSProperties, type KeyboardEvent, type PointerEvent, useRef, useState } from 'react'

import { Media } from '@/components/ui'
import type { PlacaCatalogo } from '@/lib/catalogo'
import { UI } from '@/lib/ui-strings'

const C = UI.catalogo

/** Desde acá la franja es acordeón; debajo, carrusel (en tablet, 10 paneles quedarían en ~45 px). */
const ESCRITORIO = '(min-width: 64rem)'

/** Parte del ancho que ocupa el panel abierto; el resto se reparte en partes iguales. */
const ANCHO_ABIERTO = 0.42

type Props = {
  placas: PlacaCatalogo[]
  /** Nombre de la franja para lectores de pantalla ("Placas de la línea Imperial"). */
  etiqueta: string
  /** La primera línea pide sus texturas enseguida; las demás, al acercarse (lazy). */
  prioridad?: boolean
  onAbrir: (slug: string) => void
}

/**
 * Franja de texturas de una línea (D-048). Desde 1024 px, acordeón horizontal: siempre hay un panel
 * abierto (el primero al cargar); el mouse o el foco lo cambian y un clic en el abierto abre la
 * ficha. Debajo, carrusel con scroll-snap y un toque abre la ficha. Una sola lista de botones para
 * los dos: el cambio es de CSS. Flechas, Inicio y Fin recorren la franja (un solo punto de tab).
 */
export function TexturaAccordion({ placas, etiqueta, prioridad = false, onAbrir }: Props) {
  const [abierto, setAbierto] = useState(0)
  const botones = useRef<(HTMLButtonElement | null)[]>([])

  const alHacerClic = (i: number, slug: string) => {
    // En el acordeón, un toque (sin hover) primero abre el panel; en el carrusel, directo a la ficha.
    if (window.matchMedia(ESCRITORIO).matches && i !== abierto) setAbierto(i)
    else onAbrir(slug)
  }

  const alPasar = (e: PointerEvent, i: number) => {
    if (e.pointerType === 'mouse') setAbierto(i)
  }

  const alTeclear = (e: KeyboardEvent<HTMLUListElement>) => {
    const actual = botones.current.findIndex((b) => b === document.activeElement)
    if (actual < 0) return
    const ultimo = placas.length - 1
    const destino = {
      ArrowRight: Math.min(actual + 1, ultimo),
      ArrowDown: Math.min(actual + 1, ultimo),
      ArrowLeft: Math.max(actual - 1, 0),
      ArrowUp: Math.max(actual - 1, 0),
      Home: 0,
      End: ultimo,
    }[e.key]
    if (destino === undefined) return
    e.preventDefault()
    botones.current[destino]?.focus()
  }

  const estilo = {
    '--abierto-crece': ((ANCHO_ABIERTO * (placas.length - 1)) / (1 - ANCHO_ABIERTO)).toFixed(3),
  } as CSSProperties

  return (
    <ul className="acordeon" aria-label={etiqueta} style={estilo} onKeyDown={alTeclear}>
      {placas.map((p, i) => {
        const esAbierto = i === abierto
        const ids = { descripcion: `${p.slug}-descripcion`, detalle: `${p.slug}-detalle` }
        return (
          <li key={p.id} className="acordeon-panel" data-abierto={esAbierto || undefined}>
            <button
              ref={(b) => {
                botones.current[i] = b
              }}
              type="button"
              className="acordeon-boton"
              aria-expanded={esAbierto}
              aria-label={p.nombre}
              aria-describedby={[p.descripcion && ids.descripcion, ids.detalle]
                .filter(Boolean)
                .join(' ')}
              tabIndex={esAbierto ? 0 : -1}
              onClick={() => alHacerClic(i, p.slug)}
              onFocus={() => setAbierto(i)}
              onPointerEnter={(e) => alPasar(e, i)}
            >
              <span
                className="acordeon-textura"
                style={p.color ? ({ '--muestra-color': p.color } as CSSProperties) : undefined}
              >
                {p.textura ? (
                  <Media
                    media={{ ...p.textura, alt: '' }}
                    llenar
                    // El mismo archivo sirve al panel abierto (≈ 42 % del ancho) y a la tarjeta.
                    sizes="(min-width: 64rem) 42vw, 72vw"
                    priority={prioridad}
                    mostrarAviso={false}
                  />
                ) : (
                  <span className="acordeon-proxima text-medida">{C.imagenProxima}</span>
                )}
              </span>

              {/* Colapsado, al pasar el mouse: el nombre en vertical. */}
              <span className="acordeon-rotulo text-medida" aria-hidden="true">
                {p.nombre}
              </span>

              {/* Abierto (acordeón): nombre, carácter y detalle sobre un velo. */}
              <span className="acordeon-info">
                <span className="acordeon-velo">
                  <span className="acordeon-nombre" aria-hidden="true">
                    {p.nombre}
                  </span>
                  {p.descripcion && (
                    <span id={ids.descripcion} className="acordeon-descripcion">
                      {p.descripcion}
                    </span>
                  )}
                  <span id={ids.detalle} className="acordeon-detalle text-medida">
                    {p.acabado}
                    {p.rh && (
                      <>
                        <span className="insignia-rh" aria-hidden="true">
                          {C.rh}
                        </span>
                        <span className="sr-only">, {C.rhLargo}</span>
                      </>
                    )}
                  </span>
                  <span className="acordeon-ver text-medida" aria-hidden="true">
                    {C.verFicha} →
                  </span>
                </span>
              </span>

              {/* Carrusel: nombre y acabado debajo de la foto. */}
              <span className="acordeon-pie" aria-hidden="true">
                <span className="block text-small text-fg-heading">{p.nombre}</span>
                <span className="acordeon-pie-detalle text-medida text-fg-muted">
                  {p.acabado}
                  {p.rh && <span className="insignia-rh">{C.rh}</span>}
                </span>
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
