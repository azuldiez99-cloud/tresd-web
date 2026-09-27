import type { MediaData } from '@/lib/media'
import type { Materiale as Placa } from '@/payload-types'

// Catálogo de materiales (docs/06 §8): estado en la URL, filtro y orden. Funciones puras: las usa el
// componente en el servidor (primer HTML, también sin JS) y en el navegador (al filtrar).

export type Tono = Placa['tono']

/** Lo que el catálogo necesita de cada placa (liviano: pueden ser 200+). */
export type PlacaCatalogo = {
  id: number
  slug: string
  nombre: string
  codigo: string | null
  familia: { slug: string; nombre: string } | null
  tono: Tono
  destacado: boolean
  descripcion: string | null
  /** Filas de la ficha ya resueltas, solo las cargadas: [rótulo, valor]. */
  datos: [string, string][]
  textura: MediaData | null
  ambiente: MediaData | null
  /** #RRGGBB del CMS: fondo mientras carga la textura y desempate del orden por tono. */
  color: string | null
  esPlaceholder: boolean
  /** Tipologías que la sugieren: "Usala en cocinas…" (docs/06 §1.5). */
  usos: { nombre: string; href: string }[]
}

export const ORDENES = ['destacados', 'nombre', 'tono'] as const
export type Orden = (typeof ORDENES)[number]

export type EstadoCatalogo = {
  q: string
  familias: string[]
  tonos: Tono[]
  orden: Orden
  /** Slug de la placa abierta en la vista ampliada. */
  placa: string | null
  /** Cuántas se muestran (de a TANDA): con 200+ placas no se pinta todo de una. */
  ver: number
}

/** Placas por tanda en la grilla. */
export const TANDA = 48

export const ESTADO_INICIAL: EstadoCatalogo = {
  q: '',
  familias: [],
  tonos: [],
  orden: 'destacados',
  placa: null,
  ver: TANDA,
}

const TONOS_VALIDOS: readonly Tono[] = ['claro', 'medio', 'oscuro']

type Parametros = { get(clave: string): string | null; getAll(clave: string): string[] }

/** `?familia=maderas,lisos` o `?familia=maderas&familia=lisos` (el formulario sin JS): las dos. */
const lista = (p: Parametros, clave: string) => [
  ...new Set(
    p
      .getAll(clave)
      .flatMap((v) => v.split(','))
      .map((v) => v.trim())
      .filter(Boolean),
  ),
]

export function leerEstado(p: Parametros): EstadoCatalogo {
  const orden = p.get('orden')
  return {
    q: (p.get('q') ?? '').trim().slice(0, 60),
    familias: lista(p, 'familia'),
    tonos: lista(p, 'tono').filter((t): t is Tono => TONOS_VALIDOS.includes(t as Tono)),
    orden: ORDENES.includes(orden as Orden) ? (orden as Orden) : 'destacados',
    placa: p.get('placa') || null,
    ver: Math.max(TANDA, Math.min(5000, Math.floor(Number(p.get('ver')) || 0))),
  }
}

/** Parámetros desde un objeto de Next (`searchParams`). */
export function parametros(obj: Record<string, string | string[] | undefined>): Parametros {
  const valores = (clave: string) => [obj[clave] ?? []].flat()
  return { get: (clave) => valores(clave)[0] ?? null, getAll: valores }
}

/** Query string mínima: lo que está en su valor por defecto no se escribe. */
export function queryDeEstado(e: EstadoCatalogo): string {
  const p = new URLSearchParams()
  if (e.q) p.set('q', e.q)
  if (e.familias.length) p.set('familia', e.familias.join(','))
  if (e.tonos.length) p.set('tono', e.tonos.join(','))
  if (e.orden !== 'destacados') p.set('orden', e.orden)
  if (e.ver > TANDA) p.set('ver', String(e.ver))
  if (e.placa) p.set('placa', e.placa)
  const texto = p.toString().replace(/%2C/g, ',')
  return texto ? `?${texto}` : ''
}

export const hayFiltros = (e: EstadoCatalogo) =>
  Boolean(e.q) || e.familias.length > 0 || e.tonos.length > 0

/** Sin tildes ni mayúsculas: "Nogal" encuentra "nogal", "lino" encuentra "Líno". */
export const normalizar = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

/** Luminancia aproximada de #RRGGBB (0–1); sin color, al medio. */
export function luminancia(hex: string | null): number {
  if (!hex || !/^#[0-9a-f]{6}$/i.test(hex)) return 0.5
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [
    number,
    number,
    number,
  ]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const ORDEN_TONO: Record<Tono, number> = { claro: 0, medio: 1, oscuro: 2 }

/**
 * Filtra (búsqueda por nombre o código, familias y tonos combinables: dentro de una faceta suma,
 * entre facetas restringe) y ordena. La lista llega en el orden de /admin.
 */
export function filtrarPlacas(placas: PlacaCatalogo[], e: EstadoCatalogo): PlacaCatalogo[] {
  const q = normalizar(e.q)
  const resultado = placas.filter(
    (p) =>
      (!q || normalizar(`${p.nombre} ${p.codigo ?? ''}`).includes(q)) &&
      (e.familias.length === 0 || (p.familia !== null && e.familias.includes(p.familia.slug))) &&
      (e.tonos.length === 0 || e.tonos.includes(p.tono)),
  )
  if (e.orden === 'nombre')
    return resultado.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es', { numeric: true }))
  if (e.orden === 'tono')
    return resultado.sort(
      (a, b) =>
        ORDEN_TONO[a.tono] - ORDEN_TONO[b.tono] || luminancia(b.color) - luminancia(a.color),
    )
  // Destacadas primero; el resto, en el orden del catálogo (sort es estable). `filter` ya devolvió
  // un arreglo nuevo: ordenarlo no toca la lista original.
  return resultado.sort((a, b) => Number(b.destacado) - Number(a.destacado))
}
