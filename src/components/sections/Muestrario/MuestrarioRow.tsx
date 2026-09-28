import type { ChipMuestra } from '@/lib/muestrario'

import { MuestraChip } from './MuestraChip'

/** La copia del medio es la real: la que se ve sin animación y la que recorre el teclado. */
export const COPIA_REAL = 1

type Props = {
  chips: ChipMuestra[]
  /** Hacia dónde se desplaza la fila: -1 izquierda, 1 derecha. */
  sentido: -1 | 1
  /** Copias de la lista para el loop (al menos 3; ver `copiasNecesarias`). */
  copias: number
  etiqueta: string
}

/**
 * Fila del muestrario: una ventana con máscara en los bordes y una pista con la lista repetida.
 * Sin animación (movimiento reducido o sin JS) se ve solo la copia real, como carril con scroll.
 */
export function MuestrarioRow({ chips, sentido, copias, etiqueta }: Props) {
  return (
    <div className="muestrario-fila" data-fila={sentido}>
      <div className="muestrario-pista" data-pista="">
        {Array.from({ length: copias }, (_, c) => {
          const real = c === COPIA_REAL
          return (
            <ul
              key={c}
              className="muestrario-copia"
              aria-label={real ? etiqueta : undefined}
              aria-hidden={real ? undefined : true}
              data-copia={real ? undefined : ''}
            >
              {chips.map((chip) => (
                <li key={chip.id}>
                  <MuestraChip chip={chip} enfocable={real} />
                </li>
              ))}
            </ul>
          )
        })}
      </div>
    </div>
  )
}
