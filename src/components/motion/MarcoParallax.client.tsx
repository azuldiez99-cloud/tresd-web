'use client'

import { type CSSProperties, type ReactNode, useEffect, useRef } from 'react'

import { cn } from '@/lib/cn'
import { CONSULTA } from '@/lib/motion/preferencias'
import { alScrollear, progresoDeCruce, soportaScrollTimeline } from '@/lib/motion/scroll'
import { PARALLAX_RECORRIDO } from '@/lib/motion/tokens'
import { useMediaQuery } from '@/lib/motion/useReducedMotion'

type MarcoParallaxProps = {
  children: ReactNode
  /** Fracción del recorrido máximo (0–1). */
  intensidad: number
  className?: string
  /** Lo que no se mueve con la imagen (la marca "Ejemplo"). */
  fijo?: ReactNode
}

/**
 * Marco con recorte y capa que se desplaza más lento que la página. Donde el navegador soporta
 * `animation-timeline: view()` lo hace el CSS (fuera del hilo principal); si no, este componente
 * escribe el transform en cada frame mientras el marco está a la vista. En los dos casos solo desde
 * desktop y sin movimiento reducido (docs/07 §3, §5).
 */
export function MarcoParallax({ children, intensidad, className, fijo }: MarcoParallaxProps) {
  const marco = useRef<HTMLDivElement>(null)
  const capa = useRef<HTMLDivElement>(null)
  const activo = useMediaQuery(CONSULTA.parallax)

  useEffect(() => {
    const m = marco.current
    const c = capa.current
    if (!activo || !m || !c || soportaScrollTimeline()) return

    let visible = false
    const pintar = () => {
      if (!visible) return
      const { top, height } = m.getBoundingClientRect()
      const progreso = progresoDeCruce(top, height, window.innerHeight)
      const extremo = (height * PARALLAX_RECORRIDO * intensidad) / 2
      c.style.transform = `translate3d(0, ${(-extremo + 2 * extremo * progreso).toFixed(2)}px, 0)`
    }
    const observer = new IntersectionObserver(([entrada]) => {
      visible = entrada?.isIntersecting ?? false
      pintar()
    })
    observer.observe(m)
    const dejar = alScrollear(pintar)
    return () => {
      observer.disconnect()
      dejar()
      c.style.transform = ''
    }
  }, [activo, intensidad])

  return (
    <div
      ref={marco}
      className={cn('parallax', className)}
      style={{ '--parallax-intensidad': intensidad } as CSSProperties}
    >
      <div ref={capa} className="parallax-capa">
        {children}
      </div>
      {fijo}
    </div>
  )
}
