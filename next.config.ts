import { withPayload } from '@payloadcms/next/withPayload'
import { createHash } from 'crypto'
import { readFileSync } from 'fs'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

/**
 * Versión del modelo del CMS: cambia cuando cambian las colecciones o los globals (sus tipos
 * generados). Entra en las claves de la caché de datos (src/lib/queries/cache.ts) para que un deploy
 * con campos nuevos nunca lea un documento cacheado con la forma anterior (D-034).
 */
const versionEsquemaCMS = createHash('sha1')
  .update(readFileSync(path.resolve(dirname, 'src/payload-types.ts')))
  .digest('hex')
  .slice(0, 12)

const nextConfig: NextConfig = {
  env: { VERSION_ESQUEMA_CMS: versionEsquemaCMS },
  // Dos root layouts (sitio y panel): la 404 de las URLs que no existen sale de
  // src/app/global-not-found.tsx, que reusa el layout del sitio (docs/06 §13).
  experimental: { globalNotFound: true },
  // CLAUDE.md lo mantiene el proyecto: que `next dev` no le agregue su bloque de reglas (D-023).
  agentRules: false,
  // `pnpm dev` abierto desde un celular u otra computadora de la red local (http://192.168.x.x:3000):
  // sin esto, Next responde 403 a los scripts y la página queda sin JS (sin muestrario animado, sin
  // acordeón ni menú). Solo afecta al servidor de desarrollo.
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*', 'manicotti-cackle-concise.ngrok-free.dev'],
  // Metadata siempre en el <head> del HTML inicial, para cualquier agente (no solo los bots de la
  // lista de Next): buscadores e IA que no ejecutan JS la leen igual. Sale de consultas cacheadas,
  // así que no demora la respuesta (D-029).
  htmlLimitedBots: /.*/,
  // La imagen para compartir lee la paleta de tokens.css en el servidor (docs/08 §2).
  outputFileTracingIncludes: { '/og': ['./src/styles/tokens.css'] },
  images: {
    // Anchos de los srcset (D-041): los de pantallas reales (mobile 1x–3x, desktop hasta 1440 en
    // retina) sin los intermedios de Next. Con 60 imágenes en el home, cada ancho de más son ~1 KB
    // de HTML y una variante más que generar y cachear.
    deviceSizes: [640, 828, 1080, 1440, 1920, 2560],
    imageSizes: [64, 128, 256, 384],
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
