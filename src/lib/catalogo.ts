import type { MediaData } from '@/lib/media'
import type { Materiale as Placa } from '@/payload-types'

// Catálogo de materiales por línea (docs/06 §8, D-048): tipos y funciones puras que usan el
// servidor (primer HTML) y el navegador.

export type Tono = Placa['tono']

/** Lo que el catálogo necesita de cada placa. */
export type PlacaCatalogo = {
  id: number
  slug: string
  nombre: string
  codigo: string | null
  familia: { slug: string; nombre: string } | null
  linea: { slug: string; nombre: string } | null
  acabado: string | null
  /** Se fabrica también en tablero resistente a la humedad. */
  rh: boolean
  tono: Tono
  destacado: boolean
  descripcion: string | null
  estilos: string[]
  /** Filas de la ficha ya resueltas, solo las cargadas: [rótulo, valor]. */
  datos: [string, string][]
  textura: MediaData | null
  ambiente: MediaData | null
  /** #RRGGBB del CMS: fondo mientras carga la textura. */
  color: string | null
  esPlaceholder: boolean
  /** Tipologías que la sugieren: "Usala en cocinas…" (docs/06 §1.5). */
  usos: { nombre: string; href: string }[]
  /** Slugs de las placas que combinan con esta ("Combina con…"), en el orden de /admin. */
  combinaciones: string[]
}

export type LineaCatalogo = {
  slug: string
  nombre: string
  bajada: string | null
  placas: PlacaCatalogo[]
}

/**
 * Una sección por línea, en el orden de /admin, con sus placas en el orden del catálogo. Las líneas
 * sin placas y las placas sin línea no se muestran.
 */
export function agruparPorLinea(
  lineas: { slug: string; nombre: string; bajada?: string | null }[],
  placas: PlacaCatalogo[],
): LineaCatalogo[] {
  return lineas
    .map((l) => ({
      slug: l.slug,
      nombre: l.nombre,
      bajada: l.bajada ?? null,
      placas: placas.filter((p) => p.linea?.slug === l.slug),
    }))
    .filter((l) => l.placas.length > 0)
}

/**
 * La placa abierta en la ficha: `?placa=<slug>` (el home y los proyectos enlazan así). También
 * acepta el `id` del catálogo Faplac (`imperial_bordeaux` → `imperial-bordeaux`).
 */
export function placaDeLaUrl(params: { get(clave: string): string | null }): string | null {
  return params.get('placa')?.trim().toLowerCase().replaceAll('_', '-') || null
}

/** URL de la página con una placa abierta, o sin ninguna. */
export const urlDePlaca = (ruta: string, slug: string | null): string =>
  slug ? `${ruta}?placa=${encodeURIComponent(slug)}` : ruta

/** id de la sección de una línea (ancla de la navegación lateral). */
export const idDeLinea = (slug: string) => `linea-${slug}`
