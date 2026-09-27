/**
 * Utilidades de scroll (docs/07 §3–4). Nunca reemplazan el scroll nativo: solo lo leen o piden un
 * desplazamiento puntual (un botón "siguiente" de un carril horizontal).
 */
import { prefiereMovimientoReducido } from './preferencias'

export const acotar = (valor: number, min: number, max: number) =>
  Math.min(max, Math.max(min, valor))

/**
 * Cuánto cruzó un elemento el viewport, de 0 a 1: 0 cuando su borde superior asoma por abajo de la
 * pantalla, 1 cuando su borde inferior sale por arriba. Es el mismo rango que `view()` en CSS
 * (animation-range: cover), así el respaldo en JS se mueve igual que la versión en CSS.
 */
export function progresoDeCruce(arriba: number, alto: number, altoViewport: number): number {
  const recorrido = altoViewport + alto
  if (recorrido <= 0) return 0
  return acotar((altoViewport - arriba) / recorrido, 0, 1)
}

/**
 * Recorrido de un contenedor alto con un escenario fijo (sticky) adentro, de 0 a 1: 0 cuando su
 * borde superior llega al borde superior de la pantalla, 1 cuando su borde inferior llega al
 * inferior (el tramo en que el escenario queda fijo). Es `animation-range: contain` de `view()`.
 */
export function progresoFijado(arriba: number, alto: number, altoViewport: number): number {
  const recorrido = alto - altoViewport
  if (recorrido <= 0) return arriba <= 0 ? 1 : 0
  return acotar(-arriba / recorrido, 0, 1)
}

/** true si alguna parte del elemento está dentro de la pantalla. */
export function estaEnPantalla(elemento: Element): boolean {
  const { top, bottom } = elemento.getBoundingClientRect()
  return bottom > 0 && top < window.innerHeight
}

/** true si el navegador soporta animaciones atadas al scroll en CSS (corren fuera del hilo principal). */
export function soportaScrollTimeline(): boolean {
  return typeof CSS !== 'undefined' && CSS.supports('animation-timeline', 'view()')
}

const suscriptores = new Set<() => void>()
let pendiente = false

function avisar() {
  pendiente = false
  for (const suscriptor of suscriptores) suscriptor()
}

function programar() {
  if (pendiente) return
  pendiente = true
  requestAnimationFrame(avisar)
}

/**
 * Un único listener de scroll y resize para todo el sitio (pasivo, a lo sumo una llamada por
 * frame). Devuelve cómo desuscribirse.
 */
export function alScrollear(callback: () => void): () => void {
  if (suscriptores.size === 0) {
    window.addEventListener('scroll', programar, { passive: true })
    window.addEventListener('resize', programar, { passive: true })
  }
  suscriptores.add(callback)
  return () => {
    suscriptores.delete(callback)
    if (suscriptores.size > 0) return
    window.removeEventListener('scroll', programar)
    window.removeEventListener('resize', programar)
  }
}

/** Desplazamiento suave, o instantáneo si el usuario pidió reducir el movimiento. */
export function comportamientoScroll(): ScrollBehavior {
  return prefiereMovimientoReducido() ? 'auto' : 'smooth'
}

/**
 * Mueve un carril horizontal (overflow-x + scroll-snap) un ítem hacia adelante o hacia atrás. El
 * scroll-snap del carril termina de alinear el ítem.
 */
export function desplazarCarril(carril: HTMLElement, sentido: 1 | -1): void {
  const [primero, segundo] = Array.from(carril.children) as HTMLElement[]
  const paso =
    primero && segundo
      ? segundo.offsetLeft - primero.offsetLeft
      : (primero?.offsetWidth ?? carril.clientWidth)
  carril.scrollBy({ left: sentido * paso, behavior: comportamientoScroll() })
}
