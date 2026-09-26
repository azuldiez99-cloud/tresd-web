'use client'

import { type ReactNode, useEffect, useRef, useState } from 'react'

import { Container } from '@/components/ui'
import { cn } from '@/lib/cn'
import { desplazarCarril } from '@/lib/motion/scroll'
import { UI } from '@/lib/ui-strings'

type Props = {
  id: string
  /** Nombre accesible de la pista (se enfoca para recorrerla con las flechas del teclado). */
  etiqueta: string
  className?: string
  /** Los `<li>` del carril, renderizados en el servidor. */
  children: ReactNode
}

/** Margen de tolerancia en px para considerar que el carril llegó a un extremo. */
const TOLERANCIA = 4

/**
 * Carril horizontal (docs/07 §3): scroll nativo con scroll-snap, sin secuestrar el scroll vertical.
 * Botones anterior/siguiente que avanzan un ítem y se deshabilitan en los extremos; si todo entra
 * en pantalla, no se muestran.
 */
export function CarrilProyectos({ id, etiqueta, className, children }: Props) {
  const pista = useRef<HTMLUListElement>(null)
  const [extremos, setExtremos] = useState({ atras: false, adelante: true })

  useEffect(() => {
    const el = pista.current
    if (!el) return
    const medir = () =>
      setExtremos({
        atras: el.scrollLeft > TOLERANCIA,
        adelante: el.scrollLeft + el.clientWidth < el.scrollWidth - TOLERANCIA,
      })
    medir()
    el.addEventListener('scroll', medir, { passive: true })
    const observador = new ResizeObserver(medir)
    observador.observe(el)
    return () => {
      el.removeEventListener('scroll', medir)
      observador.disconnect()
    }
  }, [])

  const mover = (sentido: 1 | -1) => {
    if (pista.current) desplazarCarril(pista.current, sentido)
  }
  const hayScroll = extremos.atras || extremos.adelante

  return (
    <div className={cn('carril', className)}>
      {/* Enfocable: con foco, las flechas del teclado recorren la tira (axe: scrollable-region-focusable). */}
      <ul ref={pista} id={id} tabIndex={0} aria-label={etiqueta} className="carril-pista">
        {children}
      </ul>
      {hayScroll && (
        <Container className="mt-6 flex gap-2">
          <button
            type="button"
            aria-controls={id}
            aria-label={UI.anterior}
            disabled={!extremos.atras}
            onClick={() => mover(-1)}
            className="carril-boton"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            aria-controls={id}
            aria-label={UI.siguiente}
            disabled={!extremos.adelante}
            onClick={() => mover(1)}
            className="carril-boton"
          >
            <span aria-hidden="true">→</span>
          </button>
        </Container>
      )}
    </div>
  )
}
