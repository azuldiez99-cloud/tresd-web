import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, test } from '@playwright/test'

// 404, política de privacidad y error (Paso 3.7, docs/06 §13, docs/08 §1).

const axe = (page: Page) =>
  new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()

const TITULAR = 'Esta página no existe, pero tu mueble sí puede.'

test.describe('404 · desktop 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('URL inexistente: status 404, titular humano, presupuesto, inicio y links útiles; axe', async ({
    page,
  }) => {
    const r = await page.goto('/esto/no/existe')
    expect(r!.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(TITULAR)
    await expect(page).toHaveTitle(/Página no encontrada/)
    const main = page.locator('main')
    await expect(main.getByRole('link', { name: 'Pedí tu presupuesto' })).toHaveAttribute(
      'href',
      /^\/presupuesto/,
    )
    await expect(main.getByRole('link', { name: 'Volvé al inicio' })).toHaveAttribute('href', '/')
    const links = main.getByRole('navigation', { name: 'Por dónde seguir' })
    for (const href of ['/muebles-a-medida/cocinas', '/proyectos', '/materiales', '/contacto'])
      await expect(links.locator(`a[href="${href}"]`)).toBeVisible()
    // El footer no repite el llamado: la 404 ya tiene el suyo.
    await expect(page.locator('.footer-llamado')).toBeHidden()
    expect((await axe(page)).violations).toEqual([])
  })

  test('un slug inexistente de una ruta dinámica también muestra la 404 del sitio', async ({
    page,
  }) => {
    for (const ruta of ['/pagina-inexistente', '/proyectos/no-existe', '/muebles-a-medida/no'])
      expect((await page.goto(ruta))!.status(), ruta).toBe(404)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(TITULAR)
    await expect(page.locator('header').first()).toBeVisible()
  })
})

test.describe('Política de privacidad', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('publicada, fuera de los buscadores y del sitemap, con titular del tratamiento; axe', async ({
    page,
    request,
  }) => {
    await page.goto('/politica-de-privacidad')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Política de privacidad')
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
    const main = page.locator('main')
    await expect(main).toContainText('CUIT 23-39458948-9')
    await expect(main).toContainText('Ley 25.326')
    await expect(main).toContainText('Agencia de Acceso a la Información Pública')
    expect((await axe(page)).violations).toEqual([])
    expect(await (await request.get('/sitemap.xml')).text()).not.toContain('politica-de-privacidad')
  })

  test('el link del consentimiento de los formularios lleva a la política', async ({ page }) => {
    await page.goto('/presupuesto')
    await page
      .locator('main')
      .getByRole('link', { name: 'política de privacidad', exact: true })
      .click()
    await expect(page).toHaveURL(/\/politica-de-privacidad$/)
  })

  test('el titular y el CUIT van solo en la política, no en el footer (docs/06 §12)', async ({
    page,
  }) => {
    await page.goto('/')
    await expect(page.locator('footer')).not.toContainText('CUIT')
  })
})

test.describe('404 · mobile 360', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true })

  test('sin scroll horizontal; axe', async ({ page }) => {
    await page.goto('/no/existe')
    const ancho = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(ancho).toBeLessThanOrEqual(360)
    expect((await axe(page)).violations).toEqual([])
  })
})
