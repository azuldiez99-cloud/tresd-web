import { readFileSync } from 'node:fs'
import path from 'node:path'

import { ImageResponse } from 'next/og'
import type { NextRequest } from 'next/server'

import { leerPaleta } from '@/lib/design/contrast'
import { mediaDesdeCMS } from '@/lib/media'
import { getAjustes } from '@/lib/queries/globales'
import { urlAbsoluta, urlDelSitio } from '@/lib/seo/sitio'
import { recortar } from '@/lib/seo/texto'

/**
 * Imagen para compartir por defecto, 1200 × 630 (docs/08 §2): fondo crema, logo, el título de la
 * página en Fraunces y una línea de cota con el dominio. La usa buildMetadata() cuando la página
 * no tiene imagen propia. Se genera al pedirla (el logo vive en la biblioteca, que en el build no
 * está disponible) y se cachea un día en el CDN.
 */
export const dynamic = 'force-dynamic'

const ANCHO = 1200
const ALTO = 630
const LARGO_MAXIMO = 110

// Colores desde tokens.css, la fuente única de HEX (next.config lo incluye en el deploy).
const paleta = leerPaleta(readFileSync(path.join(process.cwd(), 'src/styles/tokens.css'), 'utf8'))
const color = (nombre: string): string => {
  const hex = paleta[nombre]
  if (!hex) throw new Error(`Color --p-${nombre} inexistente en tokens.css`)
  return hex
}

const fuentes = new Map<string, Promise<ArrayBuffer | null>>()

/** TTF de Google Fonts (satori no lee woff2). Si no hay red, se usa la fuente por defecto. */
function fuenteGoogle(consulta: string): Promise<ArrayBuffer | null> {
  let pendiente = fuentes.get(consulta)
  if (!pendiente) {
    pendiente = (async () => {
      try {
        const css = await (
          await fetch(`https://fonts.googleapis.com/css2?family=${consulta}`)
        ).text()
        const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1]
        return url ? await (await fetch(url)).arrayBuffer() : null
      } catch {
        return null
      }
    })()
    fuentes.set(consulta, pendiente)
  }
  return pendiente
}

async function imagenComoDataUrl(url: string): Promise<string | null> {
  try {
    const respuesta = await fetch(url)
    if (!respuesta.ok) return null
    const tipo = respuesta.headers.get('content-type') ?? 'image/png'
    return `data:${tipo};base64,${Buffer.from(await respuesta.arrayBuffer()).toString('base64')}`
  } catch {
    return null
  }
}

export async function GET(request: NextRequest) {
  const ajustes = await getAjustes()
  const nombre = ajustes.nombreSitio ?? ''
  const pedido = request.nextUrl.searchParams.get('titulo')?.trim()
  // Sin título: la primera oración de la descripción por defecto (la frase de posicionamiento).
  const primeraOracion = ajustes.seoPorDefecto?.descripcion?.match(/^.+?[.!?](?=\s|$)/)?.[0]
  const texto = recortar(pedido || primeraOracion || nombre, LARGO_MAXIMO)

  const logo = mediaDesdeCMS(ajustes.marca?.logo)
  const [fraunces, plex, logoSrc] = await Promise.all([
    fuenteGoogle('Fraunces:wght@400'),
    fuenteGoogle('IBM+Plex+Mono:wght@500'),
    logo ? imagenComoDataUrl(urlAbsoluta(logo.url)) : Promise.resolve(null),
  ])
  const altoLogo = 44
  const anchoLogo =
    logo?.width && logo.height ? Math.round((altoLogo * logo.width) / logo.height) : 0

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        backgroundColor: color('crema'),
      }}
    >
      {logoSrc && anchoLogo ? (
        // eslint-disable-next-line @next/next/no-img-element -- satori solo entiende <img>
        <img src={logoSrc} width={anchoLogo} height={altoLogo} alt={nombre} />
      ) : (
        <div
          style={{
            display: 'flex',
            fontFamily: 'Plex',
            fontSize: 26,
            letterSpacing: 4,
            color: color('tinta'),
          }}
        >
          {nombre.toUpperCase()}
        </div>
      )}

      <div
        style={{
          display: 'flex',
          maxWidth: 1000,
          fontFamily: 'Fraunces',
          fontSize: texto.length > 60 ? 52 : 72,
          lineHeight: 1.08,
          letterSpacing: '-0.02em',
          color: color('tinta'),
        }}
      >
        {texto}
      </div>

      {/* Línea de cota, la firma técnica de la marca (docs/02 §1). */}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ width: 2, height: 22, backgroundColor: color('cobre') }} />
        <div style={{ flex: 1, height: 2, backgroundColor: color('linea') }} />
        <div style={{ width: 2, height: 22, backgroundColor: color('linea') }} />
        <div
          style={{
            display: 'flex',
            marginLeft: 28,
            fontFamily: 'Plex',
            fontSize: 22,
            letterSpacing: 2,
            color: color('texto-suave'),
          }}
        >
          {new URL(urlDelSitio()).host}
        </div>
      </div>
    </div>,
    {
      width: ANCHO,
      height: ALTO,
      fonts: [
        ...(fraunces ? [{ name: 'Fraunces', data: fraunces, weight: 400 as const }] : []),
        ...(plex ? [{ name: 'Plex', data: plex, weight: 500 as const }] : []),
      ],
      headers: {
        'Cache-Control': 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
      },
    },
  )
}
