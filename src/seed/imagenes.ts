import { readFileSync } from 'node:fs'
import path from 'node:path'

import sharp from 'sharp'

import { leerPaleta } from '@/lib/design/contrast'

/**
 * Imágenes placeholder técnicas (docs/11 §5): fondo lino o nogal, dibujo en línea del mueble
 * y el tipo de imagen esperada en mono. Los colores salen de tokens.css (fuente única).
 */

const paleta = leerPaleta(readFileSync(path.join(process.cwd(), 'src/styles/tokens.css'), 'utf8'))
const color = (nombre: string): string => {
  const hex = paleta[nombre]
  if (!hex) throw new Error(`Color --p-${nombre} inexistente en tokens.css`)
  return hex
}

export type Dibujo =
  | 'cocina'
  | 'placard'
  | 'bano'
  | 'dormitorio'
  | 'living'
  | 'oficina'
  | 'personalizado'
  | 'taller'
  | 'detalle'
  | 'instalacion'
  | 'edificio'

export type Placeholder = {
  archivo: string
  alt: string
  tipo: string
  tema: string
  ratio: [number, number]
  ancho: number
  dibujo: Dibujo
  oscuro?: boolean
}

const r = (x: number, y: number, w: number, h: number) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" />`
const l = (x1: number, y1: number, x2: number, y2: number, extra = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${extra}/>`

/** Elevación simple del mueble dentro de la caja (x, y, w, h). */
function trazos(d: Dibujo, x: number, y: number, w: number, h: number): string {
  const piso = y + h
  const partes: string[] = [l(x - w * 0.05, piso, x + w * 1.05, piso)]
  const modulos = (
    x0: number,
    y0: number,
    ancho: number,
    alto: number,
    n: number,
    manijas = true,
  ) => {
    const m = ancho / n
    for (let i = 0; i < n; i++) {
      partes.push(r(x0 + i * m, y0, m, alto))
      if (manijas)
        partes.push(
          l(x0 + i * m + m * 0.8, y0 + alto * 0.12, x0 + i * m + m * 0.8, y0 + alto * 0.3),
        )
    }
  }
  switch (d) {
    case 'cocina':
      modulos(x, piso - h * 0.38, w, h * 0.38, 5)
      partes.push(r(x - w * 0.01, piso - h * 0.42, w * 1.02, h * 0.04))
      modulos(x, y, w, h * 0.28, 5)
      break
    case 'placard':
      modulos(x + w * 0.1, y, w * 0.8, h, 4)
      partes.push(l(x + w * 0.1, y + h * 0.12, x + w * 0.9, y + h * 0.12))
      break
    case 'bano':
      modulos(x + w * 0.25, piso - h * 0.36, w * 0.5, h * 0.36, 2)
      partes.push(
        `<ellipse cx="${x + w * 0.5}" cy="${piso - h * 0.38}" rx="${w * 0.1}" ry="${h * 0.025}" />`,
      )
      partes.push(r(x + w * 0.32, y, w * 0.36, h * 0.4))
      break
    case 'dormitorio':
      modulos(x, y, w * 0.35, h, 2)
      partes.push(r(x + w * 0.45, piso - h * 0.2, w * 0.4, h * 0.2))
      partes.push(r(x + w * 0.45, piso - h * 0.45, w * 0.4, h * 0.25))
      modulos(x + w * 0.88, piso - h * 0.24, w * 0.12, h * 0.24, 1, false)
      break
    case 'living':
      modulos(x, piso - h * 0.22, w, h * 0.22, 4)
      for (const f of [0.25, 0.45]) partes.push(l(x + w * 0.1, y + h * f, x + w * 0.7, y + h * f))
      partes.push(r(x + w * 0.3, y + h * 0.5, w * 0.4, h * 0.22))
      break
    case 'oficina':
      partes.push(r(x, piso - h * 0.4, w * 0.75, h * 0.03))
      modulos(x + w * 0.5, piso - h * 0.37, w * 0.25, h * 0.37, 1)
      partes.push(l(x + w * 0.02, piso - h * 0.37, x + w * 0.02, piso))
      modulos(x + w * 0.8, y, w * 0.2, h, 1)
      for (const f of [0.25, 0.5, 0.75]) partes.push(l(x + w * 0.8, y + h * f, x + w, y + h * f))
      break
    case 'personalizado':
      modulos(x, piso - h * 0.3, w * 0.4, h * 0.3, 2)
      modulos(x + w * 0.4, piso - h * 0.6, w * 0.3, h * 0.6, 1)
      modulos(x + w * 0.7, piso - h, w * 0.3, h, 1)
      break
    case 'taller':
      partes.push(r(x, y + h * 0.15, w, h * 0.7))
      for (const f of [0.35, 0.6])
        partes.push(l(x + w * f, y + h * 0.15, x + w * f, y + h * 0.85, 'stroke-dasharray="12 8"'))
      partes.push(l(x, y + h * 0.5, x + w * 0.35, y + h * 0.5, 'stroke-dasharray="12 8"'))
      break
    case 'detalle':
      partes.push(r(x + w * 0.1, y + h * 0.2, w * 0.8, h * 0.08))
      partes.push(r(x + w * 0.1, y + h * 0.28, w * 0.8, h * 0.02))
      partes.push(`<circle cx="${x + w * 0.85}" cy="${y + h * 0.26}" r="${w * 0.12}" />`)
      partes.push(l(x + w * 0.1, y + h * 0.6, x + w * 0.9, y + h * 0.6))
      break
    case 'instalacion':
      modulos(x + w * 0.1, y + h * 0.1, w * 0.6, h * 0.35, 3)
      partes.push(r(x + w * 0.15, y + h * 0.05, w * 0.5, h * 0.03))
      partes.push(l(x + w * 0.8, y, x + w * 0.8, piso))
      break
    case 'edificio':
      partes.push(r(x + w * 0.2, y, w * 0.6, h))
      for (let fila = 0; fila < 8; fila++)
        for (let col = 0; col < 4; col++)
          partes.push(
            r(x + w * (0.25 + col * 0.14), y + h * (0.04 + fila * 0.115), w * 0.08, h * 0.07),
          )
      break
  }
  return partes.join('')
}

/** PNG del placeholder técnico. */
export async function placeholderTecnico(p: Placeholder): Promise<Buffer> {
  const [rw, rh] = p.ratio
  const W = p.ancho
  const H = Math.round((W * rh) / rw)
  const fondo = color(p.oscuro ? 'nogal' : 'lino')
  const trazo = color(p.oscuro ? 'sobre-oscuro-suave' : 'texto-suave')
  const texto = color(p.oscuro ? 'sobre-oscuro' : 'texto')
  const s = W / 1000
  const margen = W * 0.14
  const caja = { x: margen, y: H * 0.18, w: W - margen * 2, h: H * 0.6 }
  const cotaY = caja.y + caja.h + H * 0.07
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="100%" height="100%" fill="${fondo}"/>
  <g fill="none" stroke="${trazo}" stroke-width="${1.5 * s}" stroke-linejoin="round">
    ${trazos(p.dibujo, caja.x, caja.y, caja.w, caja.h)}
    ${l(caja.x, cotaY, caja.x + caja.w, cotaY)}
    ${l(caja.x, cotaY - 8 * s, caja.x, cotaY + 8 * s)}
    ${l(caja.x + caja.w, cotaY - 8 * s, caja.x + caja.w, cotaY + 8 * s)}
  </g>
  <g font-family="IBM Plex Mono, Consolas, monospace" fill="${texto}" letter-spacing="${1.5 * s}">
    <text x="${margen * 0.5}" y="${H * 0.08}" font-size="${14 * s}">IMAGEN DE EJEMPLO</text>
    <text x="${margen * 0.5}" y="${H - H * 0.05}" font-size="${18 * s}">${p.tipo} · ${p.tema} · ${rw}:${rh}</text>
  </g>
</svg>`
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer()
}

export type Veta = 'madera' | 'liso' | 'texturado' | 'especial'

/** Textura cuadrada de placa: color base + patrón según la familia. */
export async function texturaPlaca(hex: string, veta: Veta, lado = 1200): Promise<Buffer> {
  const lineas: string[] = []
  if (veta === 'madera') {
    for (let i = 0; i < 70; i++) {
      const y = (i / 70) * lado + ((i * 37) % 11)
      const onda = 6 + ((i * 13) % 9)
      lineas.push(
        `<path d="M0 ${y} C ${lado * 0.3} ${y - onda}, ${lado * 0.6} ${y + onda}, ${lado} ${y - onda / 2}" stroke="black" stroke-opacity="${0.04 + ((i * 7) % 5) / 100}" stroke-width="${1 + (i % 3)}" fill="none"/>`,
      )
    }
  } else if (veta === 'texturado') {
    for (let i = 0; i < lado; i += 6) {
      lineas.push(
        `<line x1="0" y1="${i}" x2="${lado}" y2="${i}" stroke="black" stroke-opacity="0.05"/>`,
      )
      lineas.push(
        `<line x1="${i}" y1="0" x2="${i}" y2="${lado}" stroke="white" stroke-opacity="0.05"/>`,
      )
    }
  } else if (veta === 'especial') {
    lineas.push(
      `<rect width="${lado}" height="${lado}" fill="white" fill-opacity="0.06"/><line x1="0" y1="${lado}" x2="${lado}" y2="0" stroke="white" stroke-opacity="0.12" stroke-width="${lado * 0.2}"/>`,
    )
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${lado}" height="${lado}"><rect width="100%" height="100%" fill="${hex}"/>${lineas.join('')}</svg>`
  return sharp(Buffer.from(svg)).jpeg({ quality: 82 }).toBuffer()
}
