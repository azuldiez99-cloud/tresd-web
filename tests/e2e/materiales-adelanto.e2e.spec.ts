import { expect, type Page, test } from '@playwright/test'

// Materiales (Paso 2.6): muestrario de placas + muestra ampliada con ficha desde 1024 px. Desde el
// Paso 5.2d el home usa el muestrario animado (muestrario.e2e); esta sección sigue en las tipologías,
// con sus placas sugeridas.

const RUTA = '/muebles-a-medida/cocinas'

const seccion = (page: Page) => page.locator('section[aria-labelledby="materiales-titulo"]')

test.describe('Materiales · desktop 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('el hover y el foco de teclado cambian la muestra ampliada y su ficha', async ({ page }) => {
    await page.goto(RUTA)
    const s = seccion(page)
    const ficha = s.locator('.muestra-ficha')
    const muestras = s.locator('.muestrario > li')
    await muestras.first().scrollIntoViewIfNeeded()
    await expect(ficha).toBeVisible()

    const nombre = (i: number) =>
      muestras
        .nth(i)
        .locator('.muestra span.text-fg-heading')
        .evaluate((e) => e.firstChild!.textContent!)

    const tercera = await nombre(2)
    await muestras.nth(2).hover()
    await expect(ficha.locator('p.text-h3')).toHaveText(tercera)
    await expect(ficha.locator('.muestra-capa[data-activo] img')).toBeVisible()
    await expect(muestras.nth(2).locator('.muestra-textura')).not.toHaveCSS(
      'outline-color',
      'rgba(0, 0, 0, 0)',
    )

    const cuarta = await nombre(3)
    await muestras.nth(3).locator('a').focus()
    await expect(ficha.locator('p.text-h3')).toHaveText(cuarta)
    await expect(muestras.nth(3).locator('a')).toHaveAttribute('href', /^\/materiales\?placa=/)
  })
})

test.describe('Materiales · mobile 360', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true })

  test('tres columnas de muestras, sin ficha, link al catálogo al final y sin scroll horizontal', async ({
    page,
  }) => {
    await page.goto(RUTA)
    const s = seccion(page)
    await s.scrollIntoViewIfNeeded()
    await expect(s.locator('.muestra-ficha')).toBeHidden()

    const medir = () =>
      s
        .locator('.muestrario > li')
        .evaluateAll((els) => els.map((e) => e.getBoundingClientRect().y))
    // Entran escalonadas: se cuenta la primera fila cuando terminó el desplazamiento del Reveal.
    await expect
      .poll(async () => {
        const ys = await medir()
        return ys.filter((y) => Math.abs(y - ys[0]!) < 1).length
      })
      .toBe(3)

    const ultima = (await medir()).at(-1)!
    const cta = await s.getByRole('link', { name: /materiales/i }).boundingBox()
    expect(cta!.y).toBeGreaterThan(ultima)

    const ancho = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(ancho).toBeLessThanOrEqual(360)
  })
})
