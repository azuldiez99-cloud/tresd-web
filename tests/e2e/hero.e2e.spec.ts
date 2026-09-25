import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

// Hero del home (Paso 2.1). Criterios: se entiende en 5 s, CTA visible sin scroll en 360×640,
// LCP < 2,5 s (medido aparte contra el build de producción, ver PROGRESO).

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

test.describe('Hero · mobile 360×640', () => {
  test.use({ viewport: { width: 360, height: 640 } })

  test('titular, bajada y CTA primario visibles sin scroll; acceso B2B como link', async ({
    page,
  }) => {
    await page.goto('/')
    const hero = page.locator('section.hero')
    // El nombre accesible: la copia animada por palabras está oculta para lectores de pantalla.
    await expect(hero.getByRole('heading', { level: 1 })).toHaveAccessibleName(
      'Diseñamos, fabricamos e instalamos muebles a medida.',
    )
    const cta = hero.getByRole('link', { name: 'Pedí tu presupuesto' })
    await expect(cta).toBeInViewport({ ratio: 1 })
    await expect(cta).toHaveAttribute('href', '/presupuesto?origen=%2F')
    await expect(hero.getByRole('link', { name: 'Cotizá tu obra' })).toHaveAttribute(
      'href',
      '/constructoras',
    )
    // En mobile la foto va debajo del header, que conserva su fondo.
    await expect(page.locator('.header-fondo')).toHaveCSS('opacity', '1')
    const anchoDocumento = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(anchoDocumento).toBeLessThanOrEqual(360)
  })

  test('sin violaciones de accesibilidad', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('section.hero')).toBeVisible()
    const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze()
    expect(violations).toEqual([])
  })
})

test.describe('Hero · desktop 1440×900', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('foto a pantalla completa bajo el header transparente; al bajar, el header recupera el fondo', async ({
    page,
  }) => {
    await page.goto('/')
    const media = page.locator('.hero-media')
    await expect(media).toBeVisible()
    expect(await media.boundingBox()).toMatchObject({ x: 0, y: 0, width: 1440, height: 900 })
    await expect(page.locator('.header-fondo')).toHaveCSS('opacity', '0')

    await page.mouse.wheel(0, 200)
    await expect(page.locator('.header')).toHaveAttribute('data-compacto', 'true')
    await expect(page.locator('.header-fondo')).toHaveCSS('opacity', '1')
  })

  test('la foto es la imagen LCP: precargada y con prioridad alta', async ({ page }) => {
    await page.goto('/')
    const img = page.locator('.hero-imagen img')
    await expect(img).toHaveAttribute('fetchpriority', 'high')
    await expect(img).not.toHaveAttribute('loading', 'lazy')
    const precargas = await page
      .locator('head link[rel="preload"][as="image"]')
      .evaluateAll((links) => links.map((l) => l.getAttribute('imagesrcset') ?? ''))
    expect(precargas.some((s) => s.includes(encodeURIComponent('seed-hero-cocina')))).toBe(true)
  })

  test('sin violaciones de accesibilidad', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('section.hero')).toBeVisible()
    const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze()
    expect(violations).toEqual([])
  })
})

test.describe('Hero · movimiento reducido', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
  })

  test('sin zoom de la foto ni máscara del titular', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('.hero-imagen')).toHaveCSS('animation-name', 'none')
    await expect(page.locator('.hero-mascara > span').first()).toHaveCSS('animation-name', 'none')
  })
})
