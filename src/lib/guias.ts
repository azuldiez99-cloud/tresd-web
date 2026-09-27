import { slugify } from '@/fields'
import type { Guia } from '@/payload-types'

// Guías (Paso 5.4, D-043): funciones puras sobre el contenido de una guía. Las usan la página, el
// listado y los tests.

export type BloqueGuia = Guia['contenido'][number]
export type TituloGuia = { id: string; texto: string }

type NodoLexical = { type?: unknown; tag?: unknown; text?: unknown; children?: unknown }

const hijos = (nodo: NodoLexical): NodoLexical[] =>
  Array.isArray(nodo.children) ? (nodo.children as NodoLexical[]) : []

/** Texto plano de un nodo de Lexical y sus hijos. */
export function textoDeNodo(nodo: NodoLexical): string {
  if (typeof nodo.text === 'string') return nodo.text
  return hijos(nodo).map(textoDeNodo).join('')
}

const raiz = (b: BloqueGuia): NodoLexical[] =>
  b.blockType === 'guiaTexto' ? hijos(b.contenido.root as NodoLexical) : []

/**
 * Títulos H2 del cuerpo, en orden, con un id único para el índice "En esta guía". Dos títulos
 * iguales no comparten ancla: el segundo lleva `-2`.
 */
export function titulosDeGuia(contenido: BloqueGuia[]): TituloGuia[] {
  const vistos = new Map<string, number>()
  return contenido.flatMap(raiz).flatMap((nodo) => {
    if (nodo.type !== 'heading' || nodo.tag !== 'h2') return []
    const texto = textoDeNodo(nodo).trim()
    const base = slugify(texto)
    if (!base) return []
    const n = (vistos.get(base) ?? 0) + 1
    vistos.set(base, n)
    return [{ id: n === 1 ? base : `${base}-${n}`, texto }]
  })
}

/**
 * Entrega los ids de `titulosDeGuia` en el mismo orden en que el texto enriquecido va pintando los
 * H2: así el índice y los títulos comparten ancla sin volver a calcularla.
 */
export function crearAnclas(titulos: TituloGuia[]): (texto: string) => string | undefined {
  const pendientes = [...titulos]
  return (texto) => {
    const i = pendientes.findIndex((t) => t.texto === texto.trim())
    return i === -1 ? undefined : pendientes.splice(i, 1)[0]!.id
  }
}

const palabras = (texto: string | null | undefined) =>
  texto ? texto.split(/\s+/).filter(Boolean).length : 0

/** Minutos de lectura (≈ 200 palabras por minuto), con las tablas y los epígrafes. Mínimo 1. */
export function minutosDeLectura(contenido: BloqueGuia[], palabrasPorMinuto = 200): number {
  const total = contenido.reduce((suma, b) => {
    if (b.blockType === 'guiaTexto') return suma + palabras(raiz(b).map(textoDeNodo).join(' '))
    if (b.blockType === 'guiaMedidas')
      return (
        suma +
        palabras(b.titular) +
        palabras(b.nota) +
        b.filas.reduce((s, f) => s + palabras(f.concepto) + palabras(f.medida), 0)
      )
    return suma + palabras(b.epigrafe)
  }, 0)
  return Math.max(1, Math.round(total / palabrasPorMinuto))
}

/** "27 de septiembre de 2026": la fecha de revisión, en la hora de Argentina. */
export function fechaDeRevision(iso: string | null | undefined): string | null {
  if (!iso) return null
  const fecha = new Date(iso)
  if (Number.isNaN(fecha.getTime())) return null
  return new Intl.DateTimeFormat('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'America/Argentina/Buenos_Aires',
  }).format(fecha)
}
