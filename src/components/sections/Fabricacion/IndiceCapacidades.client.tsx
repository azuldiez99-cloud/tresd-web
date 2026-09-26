'use client'

import { useEffect, useState } from 'react'

import { Index } from '@/components/ui'

type Props = { nombres: string[]; idBase: string }

/**
 * Índice de las capacidades en la columna fija (desde 1024 px): marca la que está en el centro de la
 * pantalla, para saber dónde se está del recorrido. Es una pista visual (aria-hidden): cada
 * capacidad ya tiene su nombre junto a la foto.
 */
export function IndiceCapacidades({ nombres, idBase }: Props) {
  const [activo, setActivo] = useState(0)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue
          const i = Number((entrada.target as HTMLElement).dataset.indice)
          if (!Number.isNaN(i)) setActivo(i)
        }
      },
      // Una franja fina en el medio de la pantalla: siempre hay como mucho una capacidad cruzándola.
      { rootMargin: '-45% 0px -45% 0px' },
    )
    nombres.forEach((_, i) => {
      const el = document.getElementById(`${idBase}-${i}`)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [nombres, idBase])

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
