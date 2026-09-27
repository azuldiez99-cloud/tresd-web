import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, test } from '@playwright/test'

// Nosotros y Fabricación: páginas del CMS por la ruta genérica (Paso 3.5, docs/06 §9–10).

const axe = (page: Page) =>
  new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()

const enMain = (page: Page, href: string) => page.locator(`main a[href="${href}"]`).first()

test.describe('Institucionales · desktop 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('/nosotros: manifiesto, hechos, zona de trabajo y links a fabricación, proyectos y contacto; axe', async ({
    page,
  }) => {
    await page.goto('/nosotros')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Diseñamos, fabricamos e instalamos.',
    )
    const titulos = await page.getByRole('heading', { level: 2 }).allTextContents()
    expect(titulos).toEqual(
      expect.arrayContaining(['Un taller que se hace cargo', 'Lo que hacemos, en hechos.']),
    )
    await expect(page.getByRole('heading', { name: 'Neuquén', level: 3 })).toBeVisible()
    for (const href of ['/fabricacion', '/proyectos', '/contacto'])
      await expect(enMain(page, href)).toBeAttached()
    expect((await axe(page)).violations).toEqual([])
  })

  test('/fabricacion: 8 etapas con la maquinaria confirmada y links a proyectos, materiales y constructoras; axe', async ({
    page,
  }) => {
    await page.goto('/fabricacion')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Fabricación propia en Plottier',
    )
    await expect(page.locator('ol.capacidades > li')).toHaveCount(8)
    await expect(page.locator('main')).toContainText('seccionadora, CNC, pegadora de cantos')
    await expect(page.locator('main')).not.toContainText('embalaje')
    for (const href of ['/proyectos', '/materiales', '/constructoras'])
      await expect(enMain(page, href)).toBeAttached()
    expect((await axe(page)).violations).toEqual([])
  })

  test('la ruta genérica publica la privacidad (desde el 3.7) y da 404 en páginas inexistentes', async ({
    request,
  }) => {
    expect((await request.get('/politica-de-privacidad')).status()).toBe(200)
    expect((await request.get('/pagina-que-no-existe')).status()).toBe(404)
  })
})

test.describe('Institucionales · mobile 360', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true })

  test('sin scroll horizontal; axe', async ({ page }) => {
    for (const ruta of ['/nosotros', '/fabricacion']) {
      await page.goto(ruta)
      const ancho = await page.evaluate(() => document.documentElement.scrollWidth)
      expect(ancho, ruta).toBeLessThanOrEqual(360)
      expect((await axe(page)).violations, ruta).toEqual([])
    }
  })
})
