import type { MetadataRoute } from 'next'

import { sitioIndexable, urlDelSitio } from '@/lib/seo/sitio'

/**
 * robots.txt (docs/08 §1). Fuera de producción no se rastrea nada. En producción, todo salvo el
 * panel, la API y las páginas internas; los archivos de la biblioteca sí (imágenes para Google
 * Imágenes y las vistas previas al compartir).
 */
export default function robots(): MetadataRoute.Robots {
  const base = urlDelSitio()
  if (!sitioIndexable()) return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/api/media/file/'],
      disallow: ['/admin', '/api/', '/dev/'],
    },
    sitemap: `${base}/sitemap.xml`,
    host: base,
  }
}
