import { expect, type Page, test } from '@playwright/test'

import { analizarAxe } from '../helpers/axe'

// Catálogo de materiales por línea (docs/06 §8, D-048, docs/10).

const axe = (page: Page) => analizarAxe(page)

test.describe('Materiales · desktop 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('una sección por línea con su franja; el primer panel abierto; axe', async ({ page }) => {
    await page.goto('/materiales')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Materiales')
    await expect(page.getByRole('heading', { level: 2, name: 'Imperial' })).toBeVisible()
    const imperial = page.locator('#linea-imperial')
    await expect(imperial.locator('[aria-expanded="true"]')).toHaveCount(1)
    await expect(imperial.locator('.acordeon-boton').first()).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect((await axe(page)).violations).toEqual([])
  })

  test('Mesopotamia (10 placas): el abierto ≈ 42 % y los colapsados ≥ 56 px', async ({ page }) => {
    await page.goto('/materiales#linea-mesopotamia')
    const franja = page.locator('#linea-mesopotamia .acordeon')
    const total = await franja.evaluate((e) => e.getBoundingClientRect().width)
    const anchos = await franja
      .locator('.acordeon-panel')
      .evaluateAll((els) => els.map((e) => e.getBoundingClientRect().width))
    expect(anchos).toHaveLength(10)
    expect(anchos[0]! / total).toBeGreaterThan(0.38)
    for (const a of anchos.slice(1)) expect(a).toBeGreaterThanOrEqual(56)
  })

  test('hover y flechas abren el panel; Enter abre la ficha; Esc la cierra y el foco vuelve', async ({
    page,
  }) => {
    await page.goto('/materiales')
    const paneles = page.locator('#linea-imperial .acordeon-boton')
    await paneles.nth(2).hover()
    await expect(paneles.nth(2)).toHaveAttribute('aria-expanded', 'true')

    await paneles.first().focus()
    await page.keyboard.press('ArrowRight')
    await expect(paneles.nth(1)).toBeFocused()
    await expect(paneles.nth(1)).toHaveAttribute('aria-expanded', 'true')
    const nombre = (await paneles.nth(1).getAttribute('aria-label'))!

    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\?placa=/)
    const ficha = page.locator('dialog[open]')
    await expect(ficha.getByRole('heading', { name: nombre })).toBeVisible()
    await expect(ficha.getByText(/^Línea Imperial/)).toBeVisible()
    await expect(ficha.getByRole('link', { name: /Consultar por esta placa/ })).toHaveAttribute(
      'href',
      new RegExp(`wa\\.me/\\d+\\?text=.*${encodeURIComponent(nombre)}.*Imperial`),
    )
    expect((await axe(page)).violations).toEqual([])

    await page.keyboard.press('Escape')
    await expect(page.locator('dialog[open]')).toHaveCount(0)
    await expect(page).toHaveURL(/\/materiales$/)
    await expect(paneles.nth(1)).toBeFocused()
  })

  test('"Combina con": un chip abre esa placa y atrás vuelve a la anterior', async ({ page }) => {
    await page.goto('/materiales?placa=imperial-bordeaux')
    const ficha = page.locator('dialog[open]')
    await ficha
      .getByRole('list', { name: 'Combina con' })
      .getByRole('link', { name: 'Castaño' })
      .click()
    await expect(page).toHaveURL(/\?placa=imperial-castano$/)
    await expect(ficha.getByRole('heading', { level: 2 })).toHaveText('Castaño')
    await page.goBack()
    await expect(page).toHaveURL(/\?placa=imperial-bordeaux$/)
  })

  test('columna de puntos: marca la línea visible y un clic lleva a otra', async ({ page }) => {
    await page.goto('/materiales')
    const nav = page.getByRole('navigation', { name: 'Líneas del catálogo' })
    await page.locator('#linea-imperial').scrollIntoViewIfNeeded()
    await expect(nav.locator('[aria-current]')).toHaveText('Imperial')
    await nav.getByRole('link', { name: 'Lisos' }).click()
    await expect(nav.locator('[aria-current]')).toHaveText('Lisos')
  })

  test('sin foto (Blanco Nature): bloque con "Imagen próximamente" sin romper la franja', async ({
    page,
  }) => {
    await page.goto('/materiales#linea-nature')
    await expect(
      page.locator('#linea-nature').getByText('Imagen próximamente', { exact: true }),
    ).toHaveCount(1)
  })

  test('un link con ?placa= (el del home) abre la ficha al cargar', async ({ page }) => {
    await page.goto('/materiales?placa=nordica-roble-escandinavo')
    await expect(page.locator('dialog[open]').getByRole('heading', { level: 2 })).toHaveText(
      'Roble Escandinavo',
    )
  })
})

test.describe('Materiales · movimiento reducido', () => {
  test.use({
    viewport: { width: 1440, height: 900 },
    contextOptions: { reducedMotion: 'reduce' },
  })

  test('el ancho de los paneles cambia sin animación', async ({ page }) => {
    await page.goto('/materiales')
    const duracion = await page
      .locator('.acordeon-panel')
      .first()
      .evaluate((e) => getComputedStyle(e).transitionDuration)
    expect(duracion).toBe('0s')
  })
})

test.describe('Materiales · mobile 390', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })

  test('acordeón vertical: bandas apiladas, el primer toque abre la banda y el segundo la ficha; sin scroll horizontal; axe', async ({
    page,
  }) => {
    await page.goto('/materiales')
    const franja = page.locator('#linea-imperial .acordeon')
    const cajas = await franja
      .locator('.acordeon-panel')
      .evaluateAll((els) => els.map((e) => e.getBoundingClientRect()))
    // Apiladas a todo el ancho: la primera abierta (320 px) y las demás cerradas (56 px).
    expect(cajas[1]!.left).toBe(cajas[0]!.left)
    expect(cajas[1]!.top).toBeGreaterThan(cajas[0]!.top)
    expect(Math.round(cajas[0]!.height)).toBe(320)
    expect(Math.round(cajas[1]!.height)).toBe(56)
    await expect(page.getByRole('navigation', { name: 'Líneas del catálogo' })).toBeHidden()
    const ancho = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(ancho).toBeLessThanOrEqual(390)
    expect((await axe(page)).violations).toEqual([])

    const segunda = franja.locator('.acordeon-boton').nth(1)
    await segunda.tap()
    await expect(segunda).toHaveAttribute('aria-expanded', 'true')
    await expect(page).toHaveURL(/\/materiales$/)
    await segunda.tap()
    await expect(page).toHaveURL(/\?placa=/)
    await expect(page.locator('dialog[open]')).toBeVisible()
  })
})
