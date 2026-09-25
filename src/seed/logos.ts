import { readFileSync } from 'node:fs'
import path from 'node:path'

import sharp from 'sharp'

/**
 * Logos de TRES D a partir de los archivos del manual (images/Logo_claro.svg y Logo_oscuro.svg).
 * Son SVG cuadrados con la imagen del wordmark incrustada en PNG (PH-021: falta el vector):
 * - Logo_claro trae dos imágenes: una máscara (la forma del wordmark) y el color.
 * - Logo_oscuro trae el mismo wordmark en crema sobre un fondo gris pegado a la imagen.
 * Se arma cada versión con la forma de la máscara y el color que usa el propio manual en cada una
 * (se mide del archivo, no se elige): nada se recolorea. Resultado: PNG recortado con fondo
 * transparente, apto para header y footer. Cuando llegue el vector, se reemplaza desde /admin.
 */

type Imagen = { data: Buffer; width: number; height: number; channels: number }

async function imagenesIncrustadas(archivo: string): Promise<Imagen[]> {
  const svg = readFileSync(path.join(process.cwd(), 'images', archivo), 'utf8')
  const bases = [...svg.matchAll(/data:image\/png;base64,([A-Za-z0-9+/=]+)/g)].map((m) => m[1])
  return Promise.all(
    bases.map(async (b) => {
      const { data, info } = await sharp(Buffer.from(b ?? '', 'base64'))
        .removeAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true })
      return { data, width: info.width, height: info.height, channels: info.channels }
    }),
  )
}

/** Color más frecuente entre los píxeles que cumplen el filtro (el relleno plano del texto). */
function colorDominante(img: Imagen, incluir: (i: number) => boolean): [number, number, number] {
  const cuenta = new Map<string, number>()
  for (let i = 0; i < img.width * img.height; i++) {
    if (!incluir(i)) continue
    const o = i * img.channels
    const clave = `${img.data[o]},${img.data[o + 1]},${img.data[o + 2]}`
    cuenta.set(clave, (cuenta.get(clave) ?? 0) + 1)
  }
  const [clave] = [...cuenta.entries()].sort((a, b) => b[1] - a[1])[0] ?? ['0,0,0']
  return clave.split(',').map(Number) as [number, number, number]
}

async function componer(mascara: Imagen, color: [number, number, number]): Promise<Buffer> {
  const rgba = Buffer.alloc(mascara.width * mascara.height * 4)
  for (let i = 0; i < mascara.width * mascara.height; i++) {
    rgba[i * 4] = color[0]
    rgba[i * 4 + 1] = color[1]
    rgba[i * 4 + 2] = color[2]
    rgba[i * 4 + 3] = mascara.data[i * mascara.channels] ?? 0
  }
  return sharp(rgba, { raw: { width: mascara.width, height: mascara.height, channels: 4 } })
    .trim({ threshold: 1 })
    .png({ compressionLevel: 9 })
    .toBuffer()
}

export async function logosDeMarca(): Promise<{ sobreClaro: Buffer; sobreOscuro: Buffer }> {
  const [mascara, colorClaro] = await imagenesIncrustadas('Logo_claro.svg')
  const [oscuro] = await imagenesIncrustadas('Logo_oscuro.svg')
  if (!mascara || !colorClaro || !oscuro)
    throw new Error('Los SVG del logo no tienen la imagen esperada')

  const esTexto = (i: number) => (mascara.data[i * mascara.channels] ?? 0) > 240
  const tinta = colorDominante(colorClaro, esTexto)
  // En la versión oscura, el texto es lo claro sobre el fondo gris.
  const crema = colorDominante(oscuro, (i) => (oscuro.data[i * oscuro.channels] ?? 0) > 200)

  return { sobreClaro: await componer(mascara, tinta), sobreOscuro: await componer(mascara, crema) }
}
