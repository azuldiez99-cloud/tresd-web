import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { EncabezadoPagina } from '@/components/paginas/EncabezadoPagina'
import { armarSitemap, COLECCIONES_EN_SITEMAP } from '@/lib/seo/sitemap'

afterEach(cleanup)

describe('sitemap con las páginas del CMS (Paso 3.7)', () => {
  it('una página nueva de /admin entra sola; una con ruta fija no se duplica; la privacidad, no', () => {
    expect(COLECCIONES_EN_SITEMAP).toContain('paginas')
    const urls = armarSitemap(
      'https://tresd.com.ar',
      [{ ruta: '/constructoras', prioridad: 0.9 }],
      {
        paginas: [
          { slug: 'constructoras', updatedAt: '2026-09-26' },
          { slug: 'garantia', updatedAt: '2026-09-26' },
          { slug: 'politica-de-privacidad', updatedAt: '2026-09-26', meta: { noIndexar: true } },
          { slug: 'borrador', updatedAt: '2026-09-26', _status: 'draft' },
        ],
      },
    ).map((u) => u.url)
    expect(urls).toEqual(['https://tresd.com.ar/constructoras', 'https://tresd.com.ar/garantia'])
  })
})

describe('EncabezadoPagina', () => {
  it('marca "Ejemplo" solo si la página es de ejemplo y los avisos están activos', () => {
    render(<EncabezadoPagina titulo="Política de privacidad" ejemplo />)
    expect(screen.getByText('Ejemplo')).toBeTruthy()
    cleanup()
    render(<EncabezadoPagina titulo="Política de privacidad" />)
    expect(screen.queryByText('Ejemplo')).toBeNull()
  })
})
