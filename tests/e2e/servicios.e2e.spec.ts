import { expect, type Page, test } from '@playwright/test'

// Servicios por tipo de cliente (Paso 2.3): P-INDEX con imagen asociada.

const seccion = (page: Page) =>
  page.getByRole('region', { name: 'Trabajamos para cada tipo de proyecto.' })

const opacidades = (page: Page) =>
  seccion(page)
    .locator('.servicio-imagen')
    .evaluateAll((els) => els.map((el) => getComputedStyle(el).opacity))

test.describe('Servicios · desktop 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('la imagen cambia con el hover y con el foco de teclado', async ({ page }) => {
    await page.goto('/')
    const s = seccion(page)
    await s.scrollIntoViewIfNeeded()
    await expect(s.locator('.servicio-visor')).toBeVisible()
    await expect(s.locator('.servicio-miniatura').first()).toBeHidden()

    await s.getByRole('listitem').nth(2).hover()
    await expect.poll(() => opacidades(page)).toEqual(['0', '0', '1', '0'])

    await s.getByRole('link', { name: 'Consultá tu proyecto' }).focus()
    await expect.poll(() => opacidades(page)).toEqual(['0', '1', '0', '0'])
  })

  test('toda la fila es el link: el título también lleva a destino', async ({ page }) => {
    await page.goto('/')
    const titulo = seccion(page).getByRole('heading', { name: 'Constructoras y desarrolladoras' })
    await titulo.scrollIntoViewIfNeeded()
    const caja = await titulo.boundingBox()
    const href = await page.evaluate(
      ([x, y]) => document.elementFromPoint(x!, y!)?.closest('a')?.getAttribute('href') ?? null,
      [caja!.x + caja!.width / 2, caja!.y + caja!.height / 2],
    )
    expect(href).toBe('/constructoras')
  })
})

test.describe('Servicios · mobile 360', () => {
  test.use({ viewport: { width: 360, height: 740 } })

  test('cada ítem con su miniatura, sin visor ni scroll horizontal', async ({ page }) => {
    await page.goto('/')
    const s = seccion(page)
    await s.scrollIntoViewIfNeeded()
    await expect(s.locator('.servicio-miniatura')).toHaveCount(4)
    await expect(s.locator('.servicio-miniatura').first()).toBeVisible()
    await expect(s.locator('.servicio-visor')).toBeHidden()
    const ancho = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(ancho).toBeLessThanOrEqual(360)
  })
})
