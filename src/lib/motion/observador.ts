/**
 * Un IntersectionObserver compartido por combinación de opciones, no uno por elemento
 * (docs/07 §4). Cada elemento avisa una sola vez, al entrar, y deja de observarse.
 */

import { alScrollear } from './scroll'

type Opciones = {
  /** Fracción del elemento que tiene que verse (0–1). Para elementos más altos que la pantalla
   * alcanza con que esa misma fracción de la pantalla esté ocupada por el elemento. */
  umbral?: number
  /** rootMargin del observer: '0px 0px -10% 0px' espera a que el elemento suba un poco más. */
  margen?: string
}

type Grupo = { observer: IntersectionObserver; avisos: Map<Element, () => void> }

const grupos = new Map<string, Grupo>()

function umbrales(umbral: number): number[] {
  const pasos = [0]
  for (let u = 0.05; u < umbral; u += 0.05) pasos.push(Number(u.toFixed(2)))
  pasos.push(umbral)
  return pasos
}

function entro(entrada: IntersectionObserverEntry, umbral: number): boolean {
  if (!entrada.isIntersecting) return false
  if (entrada.intersectionRatio >= umbral) return true
  const altoRaiz = entrada.rootBounds?.height ?? window.innerHeight
  return entrada.intersectionRect.height >= altoRaiz * umbral
}

function grupoPara(umbral: number, margen: string): Grupo {
  const clave = `${umbral}|${margen}`
  const existente = grupos.get(clave)
  if (existente) return existente

  const avisos = new Map<Element, () => void>()
  const observer = new IntersectionObserver(
    (entradas) => {
      for (const entrada of entradas) {
        if (!entro(entrada, umbral)) continue
        const avisar = avisos.get(entrada.target)
        observer.unobserve(entrada.target)
        avisos.delete(entrada.target)
        avisar?.()
      }
    },
    { threshold: umbrales(umbral), rootMargin: margen },
  )
  const grupo = { observer, avisos }
  grupos.set(clave, grupo)
  return grupo
}

/**
 * Elementos que esperan entrar. Si el usuario pasa de largo (scroll rápido, salto a un ancla), el
 * observer puede no verlos nunca intersectar: los que ya quedaron por encima de la pantalla se dan
 * por vistos, así no queda contenido oculto al volver a subir.
 */
const pendientes = new Map<Element, () => void>()
let dejarDeRevisar: (() => void) | null = null

function revisarPasados() {
  for (const [elemento, disparar] of pendientes) {
    if (elemento.getBoundingClientRect().bottom <= 0) disparar()
  }
}

/** Llama a `alEntrar` una vez, cuando el elemento entra al viewport. Devuelve cómo cancelarlo. */
export function observarEntrada(
  elemento: Element,
  alEntrar: () => void,
  { umbral = 0.3, margen = '0px' }: Opciones = {},
): () => void {
  // Sin IntersectionObserver (navegadores muy viejos) no se espera: se muestra directo.
  if (typeof IntersectionObserver === 'undefined') {
    alEntrar()
    return () => undefined
  }
  const { observer, avisos } = grupoPara(umbral, margen)

  const cancelar = () => {
    observer.unobserve(elemento)
    avisos.delete(elemento)
    pendientes.delete(elemento)
    if (pendientes.size === 0 && dejarDeRevisar) {
      dejarDeRevisar()
      dejarDeRevisar = null
    }
  }
  const disparar = () => {
    cancelar()
    alEntrar()
  }

  avisos.set(elemento, disparar)
  pendientes.set(elemento, disparar)
  observer.observe(elemento)
  dejarDeRevisar ??= alScrollear(revisarPasados)
  return cancelar
}
