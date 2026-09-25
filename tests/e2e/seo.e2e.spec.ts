import { expect, test } from '@playwright/test'

// Paso 1.7: metadata, JSON-LD, sitemap, robots e imagen para compartir.
// Corre contra un entorno local o de preview: INDEXAR_SITIO=false.

test.describe('SEO', () => {
  test('el home tiene título, descripción, canonical absoluto e imagen para compartir', async ({
    page,
  }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/TRES D Amoblamientos/)
    // En el <head> del HTML inicial para cualquier agente (htmlLimitedBots en next.config, D-029).
    const cabeza = page.locator('head')
    await expect(cabeza.locator('meta[name="description"]')).toHaveAttribute('content', /.{80,}/)
    await expect(cabeza.locator('link[rel="canonical"]')).toHaveAttribute('href', /^https?:\/\//)
    await expect(cabeza.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /^https?:\/\//,
    )
    await expect(cabeza.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'es_AR')
    await expect(cabeza.locator('meta[name="twitter:card"]')).toHaveAttribute(
      'content',
      'summary_large_image',
    )
  })

  test('fuera de producción nada se indexa', async ({ page, request }) => {
    await page.goto('/')
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
    const robots = await (await request.get('/robots.txt')).text()
    expect(robots).toMatch(/Disallow: \/\s/)
  })

  test('JSON-LD: Organization en todas las páginas; WebSite y negocio local en el home, sin datos sin confirmar', async ({
    page,
  }) => {
    await page.goto('/')
    const bloques = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((els) => els.map((el) => JSON.parse(el.textContent ?? 'null')))
    const tipos = bloques.flat().map((b: { '@type': string }) => b['@type'])
    expect(tipos).toEqual(
      expect.arrayContaining(['Organization', 'WebSite', 'HomeAndConstructionBusiness']),
    )
    const todo = JSON.stringify(bloques)
    expect(todo).not.toContain('ejemplo.com') // email sin confirmar (PH-003)
    expect(todo).not.toContain('Pellegrini') // dirección sin confirmar (PH-004)

    await page.goto('/dev/estilos')
    const enOtraPagina = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((els) => els.map((el) => JSON.parse(el.textContent ?? 'null')['@type']))
    expect(enOtraPagina).toEqual(['Organization'])
  })

  test('el sitemap lista solo rutas que existen y ningún contenido de ejemplo', async ({
    request,
  }) => {
    const respuesta = await request.get('/sitemap.xml')
    expect(respuesta.headers()['content-type']).toContain('xml')
    const xml = await respuesta.text()
    const urls = [...xml.matchAll(/<loc>(.+?)<\/loc>/g)].map((m) => new URL(m[1] ?? '').pathname)
    expect(urls).toContain('/')
    for (const ruta of urls) expect((await request.get(ruta)).status()).toBe(200)
    expect(xml).not.toContain('politica-de-privacidad')
    expect(xml).not.toContain('/dev/')
  })

  test('la imagen para compartir por defecto es un PNG de 1200 × 630', async ({ request }) => {
    const respuesta = await request.get('/og?titulo=Cocinas%20a%20medida')
    expect(respuesta.status()).toBe(200)
    expect(respuesta.headers()['content-type']).toBe('image/png')
    const png = await respuesta.body()
    // Ancho y alto del encabezado IHDR del PNG.
    expect(png.readUInt32BE(16)).toBe(1200)
    expect(png.readUInt32BE(20)).toBe(630)
  })
})
