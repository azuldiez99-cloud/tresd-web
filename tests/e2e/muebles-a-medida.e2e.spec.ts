import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, test } from '@playwright/test'

// Hub de tipologías y páginas de tipología (Paso 3.1, docs/06 §5).

const TIPOLOGIAS = [
  'cocinas',
  'placares',
  'banos',
  'dormitorios',
  'living',
  'oficinas',
  'proyectos-personalizados',
]

const tiposJsonLd = (page: Page) =>
  page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((els) =>
      els.flatMap((e) => [JSON.parse(e.textContent ?? '{}')].flat().map((s) => s['@type'])),
    )

const axe = (page: Page) =>
  new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()

test.describe('Muebles a medida · desktop 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('el hub lleva a las 7 tipologías y a /constructoras, con migas y sin violaciones de axe', async ({
    page,
  }) => {
    await page.goto('/muebles-a-medida')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Muebles a medida')
    const main = page.locator('main')
    for (const slug of TIPOLOGIAS)
      await expect(main.locator(`a[href="/muebles-a-medida/${slug}"]`).first()).toBeVisible()
    await expect(main.getByRole('link', { name: 'Cotizá tu obra' })).toHaveAttribute(
      'href',
      '/constructoras',
    )
    expect(await tiposJsonLd(page)).toContain('BreadcrumbList')
    expect((await axe(page)).violations).toEqual([])
  })

  test('cada tipología existe, con un H1 propio y canonical a su URL', async ({ request }) => {
    const titulos = new Set<string>()
    for (const slug of TIPOLOGIAS) {
      const r = await request.get(`/muebles-a-medida/${slug}`)
      expect(r.status(), slug).toBe(200)
      const html = await r.text()
      const h1 = html.match(/<h1[^>]*>([^<]+)</g) ?? []
      expect(h1, slug).toHaveLength(1)
      titulos.add(h1[0]!)
      expect(html).toContain(`/muebles-a-medida/${slug}"`)
    }
    expect(titulos.size).toBe(TIPOLOGIAS.length)
    expect((await request.get('/muebles-a-medida/no-existe')).status()).toBe(404)
  })

  test('cocinas: CTA con la tipología, WhatsApp con su mensaje, FAQ con teclado, axe', async ({
    page,
  }) => {
    await page.goto('/muebles-a-medida/cocinas')
    const nav = page.getByRole('navigation', { name: 'Ubicación en el sitio' })
    await expect(nav.getByRole('link', { name: 'Muebles a medida' })).toHaveAttribute(
      'href',
      '/muebles-a-medida',
    )
    await expect(page.getByRole('link', { name: 'Cotizá tu cocina' }).first()).toHaveAttribute(
      'href',
      '/presupuesto?tipologia=cocinas&origen=%2Fmuebles-a-medida%2Fcocinas',
    )
    await expect(
      page
        .locator('main')
        .getByRole('link', { name: /WhatsApp/ })
        .first(),
    ).toHaveAttribute('href', /text=.*cocinas/)

    const pregunta = page.locator('details.pregunta').first()
    await pregunta.locator('summary').focus()
    await page.keyboard.press('Enter')
    await expect(pregunta).toHaveAttribute('open', '')

    // Tipologías de ejemplo: migas sí; Service y FAQPage recién con contenido real (docs/08 §4).
    const tipos = await tiposJsonLd(page)
    expect(tipos).toContain('BreadcrumbList')
    expect(tipos).not.toContain('Service')
    expect((await axe(page)).violations).toEqual([])
  })
})

test.describe('Muebles a medida · mobile 360', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true })

  test('el CTA de la tipología entra en la primera pantalla y no hay scroll horizontal', async ({
    page,
  }) => {
    await page.goto('/muebles-a-medida/cocinas')
    await expect(page.getByRole('link', { name: 'Cotizá tu cocina' }).first()).toBeInViewport()
    const ancho = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(ancho).toBeLessThanOrEqual(360)
    expect((await axe(page)).violations).toEqual([])
  })
})
