'use client'

import { type CSSProperties, type KeyboardEvent, type PointerEvent, useRef, useState } from 'react'

import { Media } from '@/components/ui'
import type { PlacaCatalogo } from '@/lib/catalogo'
import { UI } from '@/lib/ui-strings'

const C = UI.catalogo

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
 * Franja de texturas de una línea (D-048). Siempre hay un panel abierto (el primero al cargar).
 * Desde 1024 px, acordeón horizontal: el mouse o el foco lo cambian y un clic en el abierto abre la
 * ficha. Debajo, acordeón vertical (bandas a todo el ancho): un toque abre la banda y otro, en la
 * abierta, la ficha. Una sola lista de botones para los dos: el cambio es de CSS. Flechas, Inicio y
 * Fin recorren la franja (un solo punto de tab).
 */
export function TexturaAccordion({ placas, etiqueta, prioridad = false, onAbrir }: Props) {
  const [abierto, setAbierto] = useState(0)
  const botones = useRef<(HTMLButtonElement | null)[]>([])
  // Un toque le da el foco al botón antes del clic: ese foco no abre el panel (lo abre el clic), si
  // no el primer toque iría directo a la ficha. El foco con el teclado sí lo abre.
  const tocando = useRef(false)

  // Sin hover (toque), el primer toque abre el panel; en el abierto, la ficha.
  const alHacerClic = (i: number, slug: string) => {
    tocando.current = false
    if (i !== abierto) setAbierto(i)
    else onAbrir(slug)
  }

  const alEnfocar = (i: number) => {
    if (!tocando.current) setAbierto(i)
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
              onFocus={() => alEnfocar(i)}
              onPointerDown={() => {
                tocando.current = true
              }}
              onPointerCancel={() => {
                tocando.current = false
              }}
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
                    // Abierto: ≈ 42 % del ancho en el acordeón horizontal, todo el ancho en el vertical.
                    sizes="(min-width: 64rem) 42vw, 100vw"
                    priority={prioridad}
                    mostrarAviso={false}
                  />
                ) : (
                  <span className="acordeon-proxima text-medida">{C.imagenProxima}</span>
                )}
              </span>

              {/* Cerrado: el nombre. Horizontal, en vertical y solo con el mouse encima. */}
              <span className="acordeon-rotulo text-medida" aria-hidden="true">
                {p.nombre}
              </span>

              {/* Abierto: nombre, carácter (solo en el horizontal) y detalle sobre un velo. */}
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
            </button>
          </li>
        )
      })}
    </ul>
  )
}
