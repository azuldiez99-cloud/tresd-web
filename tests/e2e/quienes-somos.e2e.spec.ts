import { expect, test } from '@playwright/test'

// Quiénes somos (Paso 2.2): P-SPLIT desfasado en desktop, fotos en fila en mobile.

const intersectan = (
  a: { x: number; y: number; width: number; height: number },
  b: { x: number; y: number; width: number; height: number },
) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height

test.describe('Quiénes somos · desktop 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('texto a la izquierda; el detalle superpuesto a la foto principal, en otro plano', async ({
    page,
  }) => {
    await page.goto('/#quienes-somos')
    const seccion = page.getByRole('region', {
      name: 'Un taller que se hace cargo de tu proyecto.',
    })
    await expect(seccion.getByRole('heading', { level: 3 })).toHaveCount(4)
    await expect(seccion.getByRole('link', { name: 'Conocé TRES D' })).toHaveAttribute(
      'href',
      '/nosotros',
    )

    const titulo = await seccion.getByRole('heading', { level: 2 }).boundingBox()
    const principal = await seccion.locator('.qs-principal').boundingBox()
    const detalle = await seccion.locator('.qs-detalle').boundingBox()
    expect(titulo && principal && detalle).toBeTruthy()
    expect(titulo!.x + titulo!.width).toBeLessThan(principal!.x)
    expect(intersectan(principal!, detalle!)).toBe(true)
    // El detalle sobresale por debajo de la principal.
    expect(detalle!.y + detalle!.height).toBeGreaterThan(principal!.y + principal!.height)
  })
})

test.describe('Quiénes somos · mobile 360', () => {
  test.use({ viewport: { width: 360, height: 740 } })

  test('texto primero; principal y detalle en fila, sin scroll horizontal', async ({ page }) => {
    await page.goto('/#quienes-somos')
    const seccion = page.locator('#quienes-somos')
    const texto = await seccion.getByRole('heading', { level: 2 }).boundingBox()
    const principal = await seccion.locator('.qs-principal').boundingBox()
    const detalle = await seccion.locator('.qs-detalle').boundingBox()
    expect(principal!.y).toBeGreaterThan(texto!.y)
    expect(detalle!.x).toBeGreaterThan(principal!.x + principal!.width - 1)
    expect(Math.round(detalle!.y + detalle!.height)).toBe(
      Math.round(principal!.y + principal!.height),
    )
    const ancho = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(ancho).toBeLessThanOrEqual(360)
  })
})
