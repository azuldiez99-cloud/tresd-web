import { expect, test } from '@playwright/test'

// Cierre del home (Paso 2.10): llamado a presupuesto (cobre) y contacto (crema, sin formulario).

test.describe('CTA de presupuesto y contacto · desktop 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('el llamado lleva a /presupuesto con el origen y a WhatsApp en otra pestaña', async ({
    page,
  }) => {
    await page.goto('/')
    const s = page.locator('section[aria-labelledby="cta-presupuesto-titulo"]')
    await s.scrollIntoViewIfNeeded()
    await expect(s).toHaveAttribute('data-theme', 'cobre')
    await expect(s.getByRole('link', { name: 'Pedí tu presupuesto' })).toHaveAttribute(
      'href',
      /^\/presupuesto\?origen=/,
    )
    const wa = s.getByRole('link', { name: /WhatsApp/ })
    await expect(wa).toHaveAttribute('href', /^https:\/\/wa\.me\//)
    await expect(wa).toHaveAttribute('target', '_blank')
  })

  test('/#contacto lleva a la sección, que no queda tapada por el header, y no tiene formulario', async ({
    page,
  }) => {
    await page.goto('/#contacto')
    const s = page.locator('#contacto')
    await expect(s.getByRole('heading', { level: 2 })).toBeInViewport()
    const header = await page.locator('header').first().boundingBox()
    const titulo = await s.getByRole('heading', { level: 2 }).boundingBox()
    expect(titulo!.y).toBeGreaterThanOrEqual(header!.y + header!.height - 1)
    await expect(s.locator('form')).toHaveCount(0)
    await expect(s.getByRole('link', { name: /^299/ }).first()).toBeVisible()
  })
})

test.describe('CTA de presupuesto y contacto · mobile 360', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true })

  test('botones de ancho cómodo y sin scroll horizontal', async ({ page }) => {
    await page.goto('/')
    const boton = page
      .locator('section[aria-labelledby="cta-presupuesto-titulo"]')
      .getByRole('link', { name: 'Pedí tu presupuesto' })
    await boton.scrollIntoViewIfNeeded()
    expect((await boton.boundingBox())!.height).toBeGreaterThanOrEqual(44)
    const ancho = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(ancho).toBeLessThanOrEqual(360)
  })
})
