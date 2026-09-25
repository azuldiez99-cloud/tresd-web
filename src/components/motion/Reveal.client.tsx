'use client'

import { type CSSProperties, type ReactNode, useEffect, useRef } from 'react'

import { cn } from '@/lib/cn'
import { observarEntrada } from '@/lib/motion/observador'
import { estaEnPantalla } from '@/lib/motion/scroll'
import { ESCALONADO_MAX } from '@/lib/motion/tokens'

type Etiqueta = 'div' | 'li' | 'ul' | 'ol' | 'span' | 'figure' | 'header'

type Comunes = {
  children: ReactNode
  as?: Etiqueta
  /** Retraso en pasos de 80 ms (0–2) para coordinar bloques hermanos que entran juntos. */
  orden?: 0 | 1 | 2
  /** Fracción del bloque que tiene que verse para que entre (0–1). */
  umbral?: number
  className?: string
}

export type RevealProps = Comunes &
  (
    | {
        /** subir: fade + 16 px hacia arriba (default). fundido: solo opacidad. */
        tipo?: 'subir' | 'fundido'
        /** Los hijos directos entran de a uno, 80 ms entre sí (máximo 3 pasos). */
        escalonado?: boolean
      }
    | {
        /** recorte: la imagen se descubre de arriba hacia abajo. asentar: escala 1.06 → 1. */
        tipo: 'recorte' | 'asentar'
        escalonado?: never
      }
  )

/**
 * Entrada al hacer scroll (docs/07 §3). El HTML del servidor es siempre visible: al hidratar se
 * ocultan solo los bloques que están por debajo de la pantalla, y aparecen al entrar. Lo que ya
 * está a la vista no se toca (no parpadea y no demora el LCP); sin JS, todo se ve.
 * Con movimiento reducido el CSS lo convierte en un fundido corto, sin desplazamiento.
 */
export function Reveal({
  children,
  as: Componente = 'div',
  tipo = 'subir',
  escalonado = false,
  orden = 0,
  umbral = 0.3,
  className,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const elemento = ref.current
    if (!elemento || estaEnPantalla(elemento)) return
    elemento.dataset.reveal = 'oculto'
    const cancelar = observarEntrada(
      elemento,
      () => {
        elemento.dataset.reveal = 'visible'
      },
      { umbral },
    )
    return () => {
      cancelar()
      delete elemento.dataset.reveal
    }
  }, [umbral])

  const estilo = orden
    ? ({ '--reveal-orden': Math.min(orden, ESCALONADO_MAX - 1) } as CSSProperties)
    : undefined

  return (
    <Componente
      // El tipo de ref depende de la etiqueta; todas son HTMLElement.
      ref={ref as never}
      data-reveal-tipo={tipo}
      data-reveal-escalonado={escalonado || undefined}
      className={cn('reveal', className)}
      style={estilo}
    >
      {children}
    </Componente>
  )
}
