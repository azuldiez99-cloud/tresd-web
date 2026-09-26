import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, test } from '@playwright/test'

// Listado, filtro y caso de estudio (Paso 3.3, docs/06 §7, docs/11 §4).

const CASO = '/proyectos/edificio-85-departamentos'
const AVISO = 'Imágenes ilustrativas. Fotos del proyecto próximamente.'

const axe = (page: Page) =>
  new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()

test.describe('Proyectos · desktop 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('el filtro por tipo cambia la URL y el listado; canonical a /proyectos; axe', async ({
    page,
  }) => {
    await page.goto('/proyectos')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Proyectos')
    const titulos = page.locator('main li h2')
    const total = await titulos.count()
    expect(total).toBeGreaterThanOrEqual(4)

    await page.getByRole('link', { name: 'Viviendas' }).click()
    await expect(page).toHaveURL(/\/proyectos\?tipo=vivienda$/)
    await expect(page.getByRole('link', { name: 'Viviendas' })).toHaveAttribute(
      'aria-current',
      'true',
    )
    await expect.poll(() => titulos.count()).toBeLessThan(total)
    await expect(page.getByRole('status')).toContainText('proyectos')
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/proyectos$/)
    expect((await axe(page)).violations).toEqual([])

    await page.getByRole('link', { name: 'Todos' }).click()
    await expect(page).toHaveURL(/\/proyectos$/)
    await expect.poll(() => titulos.count()).toBe(total)
  })

  test('sin JavaScript el filtro funciona igual (links con ?tipo=)', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false })
    const page = await ctx.newPage()
    await page.goto('/proyectos')
    await page.getByRole('link', { name: 'Múltiples unidades' }).click()
    await expect(page.locator('main li h2')).toHaveCount(1)
    await expect(page.locator('main li h2')).toContainText('85')
    await ctx.close()
  })

  test('caso de 85: aviso visible, ficha, CTA a #cotizar, visor con teclado, axe', async ({
    page,
  }) => {
    await page.goto(CASO)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('85 unidades')
    await expect(page.getByText(AVISO).first()).toBeVisible()
    await expect(page.locator('dl.ficha-proyecto')).toContainText('85')
    await expect(page.getByRole('link', { name: 'Cotizá una obra similar' })).toHaveAttribute(
      'href',
      '/constructoras#cotizar',
    )
    // De ejemplo: fuera de los buscadores y sin CreativeWork (docs/08 §4).
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
    const tipos = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((els) => els.map((e) => e.textContent).join(' '))
    expect(tipos).toContain('BreadcrumbList')
    expect(tipos).not.toContain('CreativeWork')
    expect((await axe(page)).violations).toEqual([])

    // Visor: abre con teclado, recorre con flechas, cierra con Esc y el foco vuelve.
    const miniatura = page.getByRole('button', { name: /^Ampliar/ }).first()
    await miniatura.focus()
    await page.keyboard.press('Enter')
    const visor = page.locator('dialog[open]')
    await expect(visor).toBeVisible()
    await expect(visor.getByText(/^1 de \d+$/)).toBeVisible()
    await expect(visor.getByText(AVISO)).toBeVisible()
    await page.keyboard.press('ArrowRight')
    await expect(visor.getByText(/^2 de \d+$/)).toBeVisible()
    expect((await axe(page)).violations).toEqual([])
    await page.keyboard.press('Escape')
    await expect(visor).toHaveCount(0)
    await expect(miniatura).toBeFocused()
  })

  test('un slug inexistente da 404', async ({ request }) => {
    expect((await request.get('/proyectos/no-existe')).status()).toBe(404)
  })
})

test.describe('Proyectos · mobile 360', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true })

  test('listado y caso sin scroll horizontal; axe', async ({ page }) => {
    for (const ruta of ['/proyectos', CASO]) {
      await page.goto(ruta)
      const ancho = await page.evaluate(() => document.documentElement.scrollWidth)
      expect(ancho, ruta).toBeLessThanOrEqual(360)
      expect((await axe(page)).violations, ruta).toEqual([])
    }
  })
})
