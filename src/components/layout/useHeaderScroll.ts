'use client'

import { type RefObject, useEffect, useRef, useState } from 'react'

import { CONSULTA } from '@/lib/motion/preferencias'
import { alScrollear } from '@/lib/motion/scroll'

/** Pasados 80 px el header se compacta (docs/06 §3). */
const UMBRAL_COMPACTO = 80
/** No se oculta hasta haber dejado atrás el primer pantallazo del header. */
const UMBRAL_OCULTAR = 240
/** Movimientos de menos de esto (inercia, rebote) no cambian el estado. */
const TOLERANCIA = 6

/**
 * Estado del header según el scroll: compacto después de 80 px; oculto al bajar y visible al subir,
 * solo desde tablet (en mobile queda fijo) y nunca con movimiento reducido, con un submenú abierto
 * o con el foco adentro del header.
 */
export function useHeaderScroll(header: RefObject<HTMLElement | null>, bloquear: boolean) {
  const [compacto, setCompacto] = useState(false)
  const [oculto, setOculto] = useState(false)
  const bloqueado = useRef(bloquear)

  useEffect(() => {
    bloqueado.current = bloquear
  }, [bloquear])

  useEffect(() => {
    const desdeTablet = window.matchMedia('(min-width: 48rem)')
    const reducido = window.matchMedia(CONSULTA.movimientoReducido)
    let ultimoY = window.scrollY

    const actualizar = () => {
      const y = window.scrollY
      setCompacto(y > UMBRAL_COMPACTO)
      const delta = y - ultimoY
      if (Math.abs(delta) < TOLERANCIA) return
      ultimoY = y
      const focoAdentro = header.current?.contains(document.activeElement) ?? false
      const puedeOcultar =
        desdeTablet.matches && !reducido.matches && !bloqueado.current && !focoAdentro
      setOculto(puedeOcultar && delta > 0 && y > UMBRAL_OCULTAR)
    }
    // Navegar con Tab hasta el header lo vuelve a mostrar.
    const alEnfocar = () => setOculto(false)

    actualizar()
    const dejar = alScrollear(actualizar)
    const nodo = header.current
    nodo?.addEventListener('focusin', alEnfocar)
    return () => {
      dejar()
      nodo?.removeEventListener('focusin', alEnfocar)
    }
  }, [header])

  return { compacto, oculto: oculto && !bloquear }
}
