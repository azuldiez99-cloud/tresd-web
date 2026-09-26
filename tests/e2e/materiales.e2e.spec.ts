import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, test } from '@playwright/test'

// Catálogo de materiales (Paso 3.4, docs/06 §8, docs/10).

const axe = (page: Page) =>
  new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()

const cantidad = async (page: Page) =>
  Number((await page.getByRole('status').first().textContent())?.match(/\d+/)?.[0])

test.describe('Materiales · desktop 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('filtros combinables con estado en la URL, atrás funciona, axe', async ({ page }) => {
    await page.goto('/materiales')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Materiales')
    const total = await cantidad(page)
    expect(total).toBeGreaterThanOrEqual(24)

    await page.getByRole('checkbox', { name: 'Maderas' }).check()
    await expect(page).toHaveURL(/\?familia=maderas$/)
    const maderas = await cantidad(page)
    expect(maderas).toBeLessThan(total)

    await page.getByRole('checkbox', { name: 'Oscuros' }).check()
    await expect(page).toHaveURL(/\?familia=maderas&tono=oscuro$/)
    await expect.poll(() => cantidad(page)).toBeLessThan(maderas)
    // Cada tarjeta dice su familia: todas son maderas.
    for (const texto of await page.locator('.catalogo-item').allTextContents())
      expect(texto).toContain('Maderas')
    expect((await axe(page)).violations).toEqual([])

    await page.goBack()
    await expect(page).toHaveURL(/\?familia=maderas$/)
    await expect(page.getByRole('checkbox', { name: 'Oscuros' })).not.toBeChecked()
    await expect.poll(() => cantidad(page)).toBe(maderas)

    await page.getByRole('button', { name: 'Limpiar filtros' }).first().click()
    await expect(page).toHaveURL(/\/materiales$/)
  })

  test('búsqueda sin resultados: mensaje y limpiar', async ({ page }) => {
    await page.goto('/materiales')
    await page.getByRole('searchbox', { name: 'Buscar por nombre o código' }).fill('zzzz')
    await expect(page.getByText('No encontramos placas con esos filtros.')).toBeVisible()
    await expect(page).toHaveURL(/\?q=zzzz$/)
    await page.getByRole('button', { name: 'Limpiar filtros' }).last().click()
    await expect(page.locator('.catalogo-item').first()).toBeVisible()
  })

  test('vista ampliada: ?placa= abre la ficha, flechas, lupa, WhatsApp, Esc y foco de vuelta; axe', async ({
    page,
  }) => {
    await page.goto('/materiales')
    const tarjeta = page.locator('.catalogo-item a').nth(1)
    const nombre = (await tarjeta.locator('span.text-small').textContent())!.replace(',', '').trim()
    await tarjeta.focus()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\?placa=/)
    const ficha = page.locator('dialog[open]')
    await expect(ficha.getByRole('heading', { name: nombre })).toBeVisible()
    await expect(ficha.getByRole('link', { name: /Consultá por este material/ })).toHaveAttribute(
      'href',
      new RegExp(`wa\\.me/\\d+\\?text=.*${encodeURIComponent(nombre)}`),
    )
    expect((await axe(page)).violations).toEqual([])

    const lupa = ficha.getByRole('button', { name: 'Acercar la textura' })
    await lupa.click()
    await expect(ficha.getByRole('button', { name: 'Alejar la textura' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )

    const url = page.url()
    await page.keyboard.press('ArrowRight')
    await expect.poll(() => page.url()).not.toBe(url)
    await expect(ficha.getByText(/^3 de \d+$/)).toBeVisible()

    await page.keyboard.press('Escape')
    await expect(page.locator('dialog[open]')).toHaveCount(0)
    await expect(page).toHaveURL(/\/materiales$/)
    await expect(tarjeta).toBeFocused()
  })

  test('un link con ?placa= (el del home) abre la ficha al cargar', async ({ page }) => {
    await page.goto('/materiales?placa=madera-clara-01')
    await expect(page.locator('dialog[open]').getByRole('heading', { level: 2 })).toHaveText(
      'Madera clara 01',
    )
  })

  test('sin JavaScript: el formulario GET filtra en el servidor', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false })
    const page = await ctx.newPage()
    await page.goto('/materiales')
    await page.getByRole('checkbox', { name: 'Lisos' }).check()
    await page.getByRole('button', { name: 'Aplicar' }).click()
    await expect(page).toHaveURL(/familia=lisos/)
    for (const texto of await page.locator('.catalogo-item').allTextContents())
      expect(texto).toContain('Lisos')
    await ctx.close()
  })
})

test.describe('Materiales · mobile 360', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true })

  test('2 columnas, filtros detrás del botón, sin scroll horizontal; axe', async ({ page }) => {
    await page.goto('/materiales')
    const [a, b] = await page
      .locator('.catalogo-item')
      .evaluateAll((els) => els.slice(0, 2).map((e) => e.getBoundingClientRect().top))
    expect(a).toBe(b)
    await expect(page.getByRole('checkbox', { name: 'Maderas' })).toBeHidden()
    const boton = page.getByRole('button', { name: /^Filtros/ })
    await boton.click()
    await expect(boton).toHaveAttribute('aria-expanded', 'true')
    await page.getByRole('checkbox', { name: 'Maderas' }).check()
    await expect(boton).toContainText('(1)')
    const ancho = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(ancho).toBeLessThanOrEqual(360)
    expect((await axe(page)).violations).toEqual([])
  })
})
