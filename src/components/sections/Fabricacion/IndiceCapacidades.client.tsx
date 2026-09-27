'use client'

import { useEffect, useState } from 'react'

import { Index } from '@/components/ui'
import { alScrollear } from '@/lib/motion/scroll'

type Props = { nombres: string[]; idBase: string }

/** La capacidad activa es la última cuyo borde superior ya pasó esta altura de la pantalla. */
const LINEA = 0.5

/**
 * Índice de las capacidades en la columna fija (desde 1024 px): marca hasta dónde se llegó del
 * recorrido. Con las fotos en dos columnas puede haber dos a la misma altura: por eso cuenta la
 * última que cruzó la mitad de la pantalla, no "la que está en el centro". Es una pista visual
 * (aria-hidden): cada capacidad ya tiene su nombre junto a la foto.
 */
export function IndiceCapacidades({ nombres, idBase }: Props) {
  const [activo, setActivo] = useState(0)
  const total = nombres.length

  useEffect(() => {
    const actualizar = () => {
      const linea = window.innerHeight * LINEA
      let ultimo = 0
      for (let i = 0; i < total; i++) {
        const el = document.getElementById(`${idBase}-${i}`)
        if (el && el.getBoundingClientRect().top < linea) ultimo = i
      }
      setActivo(ultimo)
    }
    actualizar()
    return alScrollear(actualizar)
  }, [total, idBase])

  return (
    <ol aria-hidden="true" className="capacidades-indice">
      {nombres.map((nombre, i) => (
        <li key={i} data-activo={i === activo || undefined}>
          <Index numero={i + 1} tono={i === activo ? 'acento' : 'suave'} />
          <span>{nombre}</span>
        </li>
      ))}
    </ol>
  )
}
