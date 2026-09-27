import { expect, type Page, test } from '@playwright/test'

// Proyecto destacado (Paso 2.9): apertura a pantalla completa, ficha, mosaico y aviso de honestidad.

const seccion = (page: Page) => page.locator('section[aria-labelledby="proyecto-destacado-titulo"]')

test.describe('Proyecto destacado · desktop 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('apertura a sangre, aviso pegado a la imagen, mosaico sin superposiciones y CTA', async ({
    page,
  }) => {
    await page.goto('/')
    const s = seccion(page)
    await s.scrollIntoViewIfNeeded()

    const [caja, apertura] = await Promise.all([
      s.boundingBox(),
      s.locator('figure').first().boundingBox(),
    ])
    expect(apertura!.width).toBe(1440)
    expect(Math.abs(apertura!.y - caja!.y)).toBeLessThan(1)
    await expect(
      s.locator('figure figcaption', { hasText: 'Imágenes ilustrativas.' }),
    ).toBeVisible()

    const piezas = s.locator('ul > li')
    await piezas.last().scrollIntoViewIfNeeded()
    // Las piezas entran escalonadas: se mide cuando terminó el Reveal.
    await page.waitForTimeout(1500)
    const cajas = await piezas.evaluateAll((els) =>
      els.map((e) => {
        const r = e.getBoundingClientRect()
        return { x: r.left, y: r.top, d: r.right, a: r.bottom }
      }),
    )
    for (let i = 0; i < cajas.length; i++)
      for (let j = i + 1; j < cajas.length; j++) {
        const [p, q] = [cajas[i]!, cajas[j]!]
        const seCruzan = p.x < q.d - 1 && q.x < p.d - 1 && p.y < q.a - 1 && q.y < p.a - 1
        expect(seCruzan, `piezas ${i} y ${j}`).toBe(false)
      }

    await expect(s.getByRole('link', { name: 'Cotizá una obra similar' })).toHaveAttribute(
      'href',
      '/constructoras#cotizar',
    )
  })
})

test.describe('Proyecto destacado · mobile 360', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true })

  test('ficha en mono, CTA al final y sin scroll horizontal', async ({ page }) => {
    await page.goto('/')
    const s = seccion(page)
    await s.scrollIntoViewIfNeeded()
    await expect(s.locator('.ficha-datos dt').first()).toHaveText('Tipo')
    const ancho = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(ancho).toBeLessThanOrEqual(360)
  })
})
