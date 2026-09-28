import type { MediaData } from '@/lib/media'

// Muestrario animado del home (Paso 5.2d): tipos y funciones puras que usan el servidor (qué placas
// van en cada fila y los números del catálogo) y el navegador (velocidad y loop de cada fila).

/** Lo que una ficha del muestrario necesita de su placa. */
export type ChipMuestra = {
  id: number
  slug: string
  /** Nombre comercial de la placa ("Bordeaux"). */
  modelo: string
  codigo: string | null
  linea: string | null
  href: string
  textura: MediaData
  /** #RRGGBB del CMS: fondo mientras carga la textura. */
  color: string | null
}

/** Un item de una relación del CMS: el id o el documento, según la profundidad de la consulta. */
export type RefPlaca = number | { id: number } | null | undefined

const idDe = (ref: RefPlaca): number | null =>
  typeof ref === 'number' ? ref : ref && typeof ref === 'object' ? ref.id : null

/**
 * Las fichas de una fila en el orden exacto del CMS. Una placa que no existe, no está disponible o
 * no tiene foto se saltea sin romper la fila.
 */
export function resolverFila(
  refs: RefPlaca[] | null | undefined,
  placas: ReadonlyMap<number, ChipMuestra>,
): ChipMuestra[] {
  return (refs ?? []).flatMap((ref) => {
    const id = idDe(ref)
    const chip = id === null ? undefined : placas.get(id)
    return chip ? [chip] : []
  })
}

/** Sin filas cargadas en /admin: las placas con foto, alternadas entre las dos filas. */
export function repartirEnDosFilas(chips: ChipMuestra[]): [ChipMuestra[], ChipMuestra[]] {
  return [chips.filter((_, i) => i % 2 === 0), chips.filter((_, i) => i % 2 === 1)]
}

export type ResumenCatalogo = {
  /** Diseños publicados. */
  total: number
  /** El total redondeado hacia abajo a la decena ("Más de 50 diseños"). */
  decena: number
  lineas: number
  /** Diseños que también se fabrican en tablero resistente a la humedad. */
  rh: number
}

export const decenaInferior = (n: number) => Math.floor(n / 10) * 10

/** Los números de la sección, contados sobre las placas publicadas (con o sin foto). */
export function resumirCatalogo(
  placas: { linea: string | null; resistenteHumedad: boolean }[],
): ResumenCatalogo {
  const lineas = new Set(placas.map((p) => p.linea).filter(Boolean))
  return {
    total: placas.length,
    decena: decenaInferior(placas.length),
    lineas: lineas.size,
    rh: placas.filter((p) => p.resistenteHumedad).length,
  }
}

/** "Más de {decena} diseños" → "Más de 50 diseños". Una clave desconocida queda como está. */
export function completarPlantilla(
  texto: string,
  valores: Readonly<Record<string, string | number>>,
): string {
  return texto.replace(/\{(\w+)\}/g, (todo, clave: string) =>
    clave in valores ? String(valores[clave]) : todo,
  )
}

// ── Movimiento ──

/** Velocidad de crucero de las filas, en px/s. */
export const VELOCIDAD_MUESTRARIO = 20

/**
 * Constante de tiempo de la rampa, en ms: la velocidad llega al 95 % del objetivo en 3τ (≈ 450 ms)
 * y queda prácticamente en él a los 600 ms.
 */
export const RAMPA_MS = 150

/** Pausa después de soltar un arrastre (touch) antes de retomar el movimiento. */
export const REANUDAR_TRAS_ARRASTRE_MS = 2000

/**
 * Acerca la velocidad al objetivo con una interpolación exponencial que no depende de la tasa de
 * refresco: el mismo recorrido a 60 Hz que a 120 Hz.
 */
export function acercar(actual: number, objetivo: number, dtMs: number, tau = RAMPA_MS): number {
  const siguiente = actual + (objetivo - actual) * (1 - Math.exp(-dtMs / tau))
  return Math.abs(siguiente - objetivo) < 0.01 ? objetivo : siguiente
}

/**
 * Posición de la pista dentro de un período: (−2·ancho, −ancho]. La pista tiene al menos tres copias
 * iguales y la del medio (la enfocable) arranca en el borde izquierdo; así siempre hay una copia
 * antes y otra después, y el salto de un período no se ve.
 */
export function envolver(x: number, ancho: number): number {
  if (ancho <= 0) return x
  const r = (((x + ancho) % ancho) + ancho) % ancho // [0, ancho)
  return r === 0 ? -ancho : r - 2 * ancho
}

/** Tope de copias: una fila de pocas placas en una pantalla muy ancha no multiplica el DOM. */
export const COPIAS_MAXIMAS = 8

/** Copias necesarias para que la pista cubra la fila sin huecos en cualquier posición. */
export function copiasNecesarias(anchoCopia: number, anchoFila: number): number {
  if (anchoCopia <= 0) return 3
  return Math.min(COPIAS_MAXIMAS, Math.max(3, Math.ceil(anchoFila / anchoCopia) + 2))
}
