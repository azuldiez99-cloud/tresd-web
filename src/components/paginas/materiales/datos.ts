import type { PlacaCatalogo } from '@/lib/catalogo'
import { rotuloTono, textoEspesores } from '@/lib/materiales'
import { mediaDesdeCMS, type MediaData } from '@/lib/media'
import { rutaPublica } from '@/lib/rutas'
import { UI } from '@/lib/ui-strings'
import type { Materiale as Placa } from '@/payload-types'

type Relacion = { nombre?: string | null; slug?: string | null } | number | null | undefined

const doc = (rel: Relacion) => (rel && typeof rel === 'object' ? rel : null)

/** Sin blur embebido: con 200+ placas pesa, y el color de referencia ya cubre la espera. */
const liviana = (m: MediaData | null): MediaData | null =>
  m ? { ...m, blurDataURL: undefined } : null

/**
 * Una placa del CMS → lo que usa el catálogo. La ficha lleva solo lo cargado (nunca se inventa un
 * dato) y los usos salen de las tipologías que la sugieren.
 */
export function placaDeCatalogo(
  p: Omit<Placa, 'createdAt' | 'updatedAt'>,
  usos: Map<number, { nombre: string; href: string }[]>,
): PlacaCatalogo {
  const familia = doc(p.familia as Relacion)
  const acabado = doc(p.acabado as Relacion)
  const linea = doc(p.linea as Relacion)
  const filas: [string, string | null | undefined][] = [
    [UI.ficha.tono, rotuloTono(p.tono)],
    [UI.ficha.acabado, acabado?.nombre],
    [UI.ficha.formato, p.formato],
    [UI.ficha.espesores, textoEspesores(p.espesores)],
    [UI.ficha.codigo, p.codigo],
    [UI.ficha.marca, p.marca],
    [UI.ficha.linea, linea?.nombre],
    [UI.ficha.rh, p.resistenteHumedad ? UI.ficha.rhSi : null],
    [UI.ficha.estilos, p.estilos?.length ? p.estilos.join(', ') : null],
  ]
  return {
    id: p.id,
    slug: p.slug ?? String(p.id),
    nombre: p.nombre,
    codigo: p.codigo ?? null,
    familia:
      familia?.nombre && familia.slug ? { nombre: familia.nombre, slug: familia.slug } : null,
    linea: linea?.nombre && linea.slug ? { nombre: linea.nombre, slug: linea.slug } : null,
    acabado: acabado?.nombre ?? null,
    rh: Boolean(p.resistenteHumedad),
    estilos: (p.estilos ?? []).filter(Boolean),
    tono: p.tono,
    destacado: Boolean(p.destacado),
    descripcion: p.descripcion ?? null,
    datos: filas.filter((f): f is [string, string] => Boolean(f[1])),
    textura: liviana(mediaDesdeCMS(p.imagenTextura)),
    ambiente: liviana(mediaDesdeCMS(p.imagenAmbiente)),
    color: p.colorReferencia ?? null,
    esPlaceholder: Boolean(p.esPlaceholder),
    usos: usos.get(p.id) ?? [],
    combinaciones: (p.combinaciones ?? [])
      .map((c) => doc(c as Relacion)?.slug)
      .filter((s): s is string => Boolean(s)),
  }
}

/** id de placa → tipologías que la sugieren, en el orden de /admin. */
export function usosPorPlaca(
  tipologias: { nombre: string; slug?: string | null; materialesSugeridos?: unknown }[],
): Map<number, { nombre: string; href: string }[]> {
  const mapa = new Map<number, { nombre: string; href: string }[]>()
  for (const t of tipologias) {
    const ids = Array.isArray(t.materialesSugeridos) ? t.materialesSugeridos : []
    for (const rel of ids) {
      const id = typeof rel === 'number' ? rel : (rel as { id?: number } | null)?.id
      if (typeof id !== 'number') continue
      mapa.set(id, [
        ...(mapa.get(id) ?? []),
        { nombre: t.nombre, href: rutaPublica('tipologias', t.slug) },
      ])
    }
  }
  return mapa
}
