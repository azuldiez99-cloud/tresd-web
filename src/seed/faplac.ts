import { readFile } from 'node:fs/promises'
import path from 'node:path'

import sharp from 'sharp'

import { slugify } from '@/fields'

/**
 * Catálogo real de placas Faplac (Paso 5.2, D-047): `faplac-web/placas-faplac.json` + una foto por
 * placa en `faplac-web/imagenes/<id>.jpg` (ver `faplac-web/LEEME-claude-code.md`). La clave es `id`,
 * nunca `codigo_faplac` (hay códigos repetidos entre líneas).
 */

export const CARPETA_FAPLAC = path.resolve(process.cwd(), 'faplac-web')

type PlacaJson = {
  id: string
  linea: string
  modelo: string
  codigo_faplac?: string | null
  categoria_web: string
  acabado: string
  disponible_rh: boolean
  imagen: { ruta: string; disponible: boolean; origen?: string }
  ficha: {
    descripcion?: string
    estilos_recomendados?: string[]
    combinaciones_sugeridas?: { id: string }[]
  }
}

export type PlacaFaplac = {
  slug: string
  nombre: string
  linea: string
  codigo: string | null
  familia: string
  acabado: string
  resistenteHumedad: boolean
  /** La ficha completa (máx. 300): se lee sobre la textura y en la ficha. */
  descripcion: string | null
  /** Primera oración: de ahí sale el tono cuando lo nombra. */
  primeraOracion: string | null
  estilos: string[]
  /** Slugs de "Combina con…": las oficiales de Faplac (Imperial) o las propuestas del taller. */
  combinaciones: string[]
  /** null: el catálogo no trae foto (no se publica hasta tenerla). */
  imagen: { ruta: string; generada: boolean } | null
}

export type Tono = 'claro' | 'medio' | 'oscuro'

const primeraOracion = (texto: string | undefined): string | null =>
  texto?.trim().match(/^.+?[.!?](?=\s|$)/)?.[0] ?? texto?.trim() ?? null

/** "Carácter y uso" admite 300: si no entra, no se recorta a medias; queda para escribir en /admin. */
const completa = (texto: string | undefined): string | null =>
  texto?.trim() && texto.trim().length <= 300 ? texto.trim() : null

export async function leerCatalogoFaplac(): Promise<PlacaFaplac[]> {
  const json = JSON.parse(await readFile(path.join(CARPETA_FAPLAC, 'placas-faplac.json'), 'utf8'))
  return (json.placas as PlacaJson[]).map((p) => ({
    slug: slugify(p.id),
    nombre: p.modelo,
    linea: p.linea,
    codigo: p.codigo_faplac || null,
    familia: p.categoria_web,
    acabado: p.acabado,
    resistenteHumedad: p.disponible_rh,
    descripcion: completa(p.ficha.descripcion),
    primeraOracion: primeraOracion(p.ficha.descripcion),
    estilos: p.ficha.estilos_recomendados ?? [],
    combinaciones: (p.ficha.combinaciones_sugeridas ?? []).map((c) => slugify(c.id)),
    imagen: p.imagen.disponible
      ? { ruta: p.imagen.ruta, generada: p.imagen.origen === 'color_plano_generado' }
      : null,
  }))
}

/** El tono que nombra la ficha ("un roble claro", "de tono medio"), si lo nombra. */
export function tonoDeLaDescripcion(texto: string | null): Tono | null {
  const t = texto?.toLowerCase() ?? ''
  if (/\b(tono|gris) medio\b/.test(t)) return 'medio'
  if (/\bclar[oa]\b/.test(t) || /^una? blanc[oa]\b/.test(t)) return 'claro'
  if (/\boscur[oa]\b/.test(t) || /^una? negr[oa]\b/.test(t)) return 'oscuro'
  return null
}

/**
 * Color de referencia (promedio de la foto) y tono según su luminosidad L* (CIE). Es una
 * aproximación para el filtro "Tono" cuando la ficha no lo nombra: se corrige en /admin.
 */
export async function colorYTono(archivo: Buffer): Promise<{ color: string; tono: Tono }> {
  const { channels } = await sharp(archivo).stats()
  const [r, g, b] = channels.slice(0, 3).map((c) => Math.round(c.mean))
  const lineal = (v: number) => {
    const c = v / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  const y = 0.2126 * lineal(r!) + 0.7152 * lineal(g!) + 0.0722 * lineal(b!)
  const l = y > 0.008856 ? 116 * Math.cbrt(y) - 16 : 903.3 * y
  const hex = `#${[r, g, b].map((v) => v!.toString(16).padStart(2, '0')).join('')}`
  return { color: hex, tono: l >= 72 ? 'claro' : l <= 42 ? 'oscuro' : 'medio' }
}

/**
 * Orden del muestrario del home (Paso 5.2d): `faplac-web/muestrario.json`, dos listas de `id` del
 * catálogo en el orden exacto en que se muestran. Devuelve slugs; los que no existan se saltean al
 * cargarlos.
 */
export async function leerMuestrario(): Promise<{ fila1: string[]; fila2: string[] }> {
  const json = JSON.parse(await readFile(path.join(CARPETA_FAPLAC, 'muestrario.json'), 'utf8'))
  const slugs = (lista: unknown) =>
    Array.isArray(lista) ? lista.filter((id) => typeof id === 'string').map(slugify) : []
  return { fila1: slugs(json.fila_1), fila2: slugs(json.fila_2) }
}
