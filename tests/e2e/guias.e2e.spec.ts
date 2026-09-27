import { expect, type Page, test } from '@playwright/test'

import { analizarAxe } from '../helpers/axe'

// Guías (Paso 5.4, D-043): listado, índice con anclas, tabla de medidas y links desde la tipología.

const GUIA = '/guias/medidas-de-placares'

const axe = (page: Page) =>
  analizarAxe(page, ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 360, height: 740 },
]) {
  test.describe(`Guías · ${viewport.width}`, () => {
    test.use({ viewport })

    test('el listado lleva a cada guía; un H1 y H2 por guía; axe', async ({ page }) => {
      await page.goto('/guias')
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Guías')
      const titulos = page.locator('main ol h2')
      expect(await titulos.count()).toBeGreaterThanOrEqual(3)
      expect((await axe(page)).violations).toEqual([])
      await titulos.filter({ hasText: 'Placares a medida' }).getByRole('link').click()
      await expect(page).toHaveURL(new RegExp(`${GUIA}$`))
    })

    test('el índice "En esta guía" lleva a cada título; la tabla de medidas se lee; axe', async ({
      page,
    }) => {
      await page.goto(GUIA)
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
      const indice = page.getByRole('navigation', { name: 'En esta guía' })
      await expect(indice.getByRole('link')).toHaveCount(4)
      await indice.getByRole('link', { name: /Estantes y cajones/ }).click()
      await expect(page).toHaveURL(/#estantes-y-cajones$/)
      await expect(page.locator('#estantes-y-cajones')).toBeInViewport()

      const tabla = page.locator('.tabla-medidas')
      await expect(tabla.locator('dt').first()).toHaveText('Profundidad interior')
      await expect(tabla.locator('dd').first()).toHaveText('55 a 60 cm')
      // Sin scroll horizontal en ningún ancho.
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        viewport.width,
      )
      expect((await axe(page)).violations).toEqual([])
    })
  })
}

test('la página de una tipología enlaza sus guías', async ({ page }) => {
  await page.goto('/muebles-a-medida/placares')
  const seccion = page.getByRole('region', { name: 'Para leer antes de decidir' })
  await expect(seccion.getByRole('link', { name: /Placares a medida/ })).toHaveAttribute(
    'href',
    GUIA,
  )
})

test('una guía de ejemplo va con noindex y fuera del sitemap', async ({ page, request }) => {
  await page.goto(GUIA)
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).not.toContain('/guias/')
})
