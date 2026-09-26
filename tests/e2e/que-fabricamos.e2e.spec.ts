import { expect, type Page, test } from '@playwright/test'

// Qué fabricamos (Paso 2.5): mosaico editorial y acceso a obras de múltiples unidades.

const seccion = (page: Page) => page.getByRole('region', { name: 'Qué fabricamos' })

test.describe('Qué fabricamos · desktop 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('mosaico con tamaños distintos; hover muestra "Ver →" y acerca la foto', async ({
    page,
  }) => {
    await page.goto('/')
    const s = seccion(page)
    const cocinas = s.getByRole('link', { name: /Cocinas$/ })
    await cocinas.scrollIntoViewIfNeeded()
    const piezas = s.locator('ul > li')
    const cajas = () => Promise.all([piezas.nth(0).boundingBox(), piezas.nth(1).boundingBox()])
    // Entran escalonadas: se mide cuando terminó el desplazamiento del Reveal.
    await expect
      .poll(async () => {
        const [a, b] = await cajas()
        return Math.abs(a!.y - b!.y)
      })
      .toBeLessThan(0.5)
    const [a, b] = await cajas()
    expect(a!.width).toBeGreaterThan(b!.width * 1.2)

    const ver = cocinas.locator('.tipologia-ver')
    await expect(ver).toHaveCSS('opacity', '0')
    await cocinas.hover()
    await expect(ver).toHaveCSS('opacity', '1')
    await expect(cocinas.locator('img')).not.toHaveCSS('transform', 'none')
  })

  test('siete tipologías y la banda de obras hacia /constructoras', async ({ page }) => {
    await page.goto('/')
    const s = seccion(page)
    await expect(s.locator('ul > li')).toHaveCount(7)
    await expect(s.getByRole('link', { name: 'Cotizá tu obra' })).toHaveAttribute(
      'href',
      '/constructoras',
    )
  })
})

test.describe('Qué fabricamos · mobile 360', () => {
  // Pantalla táctil: sin hover, "Ver →" tiene que estar siempre a la vista.
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true })

  test('imagen completa y pares alternados; "Ver →" siempre visible; sin scroll horizontal', async ({
    page,
  }) => {
    await page.goto('/')
    const s = seccion(page)
    await s.scrollIntoViewIfNeeded()
    const anchos = await s
      .locator('ul > li')
      .evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().width)))
    const completo = anchos[0]!
    expect(anchos.map((w) => (w === completo ? 'completa' : 'par'))).toEqual([
      'completa',
      'par',
      'par',
      'completa',
      'par',
      'par',
      'completa',
    ])
    await expect(s.locator('.tipologia-ver').first()).toHaveCSS('opacity', '1')
    const ancho = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(ancho).toBeLessThanOrEqual(360)
  })
})
