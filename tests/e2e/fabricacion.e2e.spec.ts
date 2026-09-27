import { expect, type Page, test } from '@playwright/test'

// Fabricación propia (Paso 2.7): P-STICKY en desktop, tira horizontal en mobile.

const seccion = (page: Page) => page.locator('section[aria-labelledby="fabricacion-titulo"]')

test.describe('Fabricación · desktop 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('la columna del texto queda fija mientras pasan las capacidades y el índice sigue el recorrido', async ({
    page,
  }) => {
    await page.goto('/')
    const s = seccion(page)
    const fija = s.locator('.fabricacion-fija')
    const indice = s.locator('.capacidades-indice')

    const irA = async (id: string) => {
      const y = await s
        .locator(`#${id}`)
        .evaluate((e) => e.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.4)
      await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
    }

    // El borde superior de cada capacidad queda al 40 % de la pantalla: ya pasó la mitad.
    await irA('capacidad-2')
    await expect(indice.locator('[data-activo]')).toContainText('Cantos')
    const antes = (await fija.boundingBox())!.y

    await irA('capacidad-3')
    await expect(indice.locator('[data-activo]')).toContainText('Perforado')
    expect(Math.abs((await fija.boundingBox())!.y - antes)).toBeLessThan(1)

    // La tira de mobile no está en desktop.
    await expect(s.locator('.capacidad-tira').first()).toBeHidden()
  })
})

test.describe('Fabricación · mobile 360', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true })

  test('capacidades en tira horizontal, link al taller al final y sin scroll horizontal de página', async ({
    page,
  }) => {
    await page.goto('/')
    const s = seccion(page)
    await s.scrollIntoViewIfNeeded()
    await expect(s.locator('.fabricacion-fija').getByRole('link')).toBeHidden()
    await expect(s.locator('#capacidad-0')).toBeHidden()

    const tira = s.getByRole('list', { name: /taller/ })
    const [primera, segunda] = await tira
      .locator('.capacidad-tira')
      .evaluateAll((els) => els.slice(0, 2).map((e) => e.getBoundingClientRect()))
    expect(segunda!.x).toBeGreaterThan(primera!.x + primera!.width - 1)
    expect(segunda!.y).toBe(primera!.y)

    const cta = s.getByRole('link', { name: 'Conocé el taller' })
    await expect(cta).toBeVisible()
    expect((await cta.boundingBox())!.y).toBeGreaterThan(primera!.y + primera!.height)

    const ancho = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(ancho).toBeLessThanOrEqual(360)
  })
})
