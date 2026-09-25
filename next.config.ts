import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  // CLAUDE.md lo mantiene el proyecto: que `next dev` no le agregue su bloque de reglas (D-023).
  agentRules: false,
  // Metadata siempre en el <head> del HTML inicial, para cualquier agente (no solo los bots de la
  // lista de Next): buscadores e IA que no ejecutan JS la leen igual. Sale de consultas cacheadas,
  // así que no demora la respuesta (D-029).
  htmlLimitedBots: /.*/,
  // La imagen para compartir lee la paleta de tokens.css en el servidor (docs/08 §2).
  outputFileTracingIncludes: { '/og': ['./src/styles/tokens.css'] },
  images: {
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
