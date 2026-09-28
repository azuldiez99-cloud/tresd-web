import { expect, type Page, test } from '@playwright/test'

import { analizarAxe } from '../helpers/axe'

// Muestrario animado del home (Paso 5.2d): dos filas de fichas en el orden de faplac-web/muestrario.json,
// quietas hasta que el mouse entra en la sección; carril con scroll manual con movimiento reducido.

const seccion = (page: Page) => page.locator('section[aria-labelledby="muestrario-titulo"]')

/** Posición horizontal de la pista de una fila (px). */
const posicion = (page: Page, fila: number) =>
  page.evaluate((i) => {
    const pista = document.querySelectorAll('.muestrario-filas [data-pista]')[i]!
    const t = getComputedStyle(pista).transform
    return t === 'none' ? 0 : new DOMMatrix(t).m41
  }, fila)

/** Lleva la sección a la pantalla sin pasar el mouse por encima. */
async function irALaSeccion(page: Page) {
  await page.goto('/')
  await page.mouse.move(0, 0)
  await seccion(page).evaluate((s) => s.scrollIntoView({ block: 'center', behavior: 'instant' }))
}

test.describe('Muestrario · desktop 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('números del catálogo, orden de las filas y fichas con nombre accesible', async ({ page }) => {
    await irALaSeccion(page)
    const s = seccion(page)
    await expect(s.getByRole('heading', { level: 2 })).toHaveText(/^Más de \d+0 diseños para tu mueble$/)
    await expect(s.getByText(/^\d+ diseños · \d+ líneas · \d+ resistentes a la humedad$/)).toBeVisible()

    const fila1 = s.getByRole('list', { name: 'Muestras de placas, fila 1' })
    const primera = fila1.getByRole('link').first()
    await expect(primera).toHaveAttribute('aria-label', 'Ver placa Teka Ártico, línea Nature')
    await expect(primera).toHaveAttribute('href', '/materiales?placa=nature-teka-artico')
    const fila2 = s.getByRole('list', { name: 'Muestras de placas, fila 2' })
    await expect(fila2.getByRole('link').first()).toHaveAttribute(
      'aria-label',
      'Ver placa Venezia, línea Nature',
    )
    // Las copias del loop no se anuncian ni se recorren con Tab.
    await expect(s.locator('[data-copia] a:not([tabindex="-1"])')).toHaveCount(0)
    await expect(s.getByRole('link', { name: /Explorá los materiales/ })).toHaveAttribute(
      'href',
      '/materiales',
    )
  })

  test('quieto hasta que entra el mouse; hover en una ficha frena su fila; al salir, frena', async ({
    page,
  }) => {
    await irALaSeccion(page)
    const s = seccion(page)
    await expect(s.locator('.muestrario-filas')).toHaveAttribute('data-animado', '')
    const inicial = await posicion(page, 0)
    await page.waitForTimeout(700)
    expect(await posicion(page, 0)).toBe(inicial)

    const datos = await s.getByText(/diseños · /).boundingBox()
    await page.mouse.move(datos!.x + 5, datos!.y + 5)
    await expect.poll(() => posicion(page, 0)).toBeLessThan(inicial - 5) // fila 1 → izquierda
    const f2 = await posicion(page, 1)
    await expect.poll(() => posicion(page, 1)).toBeGreaterThan(f2 + 5) // fila 2 → derecha

    // Hover en una ficha de la fila 1: se levanta, muestra la línea y la fila frena.
    const punto = await page.evaluate(() => {
      const chips = [...document.querySelectorAll('.muestrario-fila')[0]!.querySelectorAll('a')]
      const b = chips.map((a) => a.getBoundingClientRect()).find((r) => r.left > 400 && r.right < 1000)!
      return { x: b.left + b.width / 2, y: b.top + b.height / 2 }
    })
    await page.mouse.move(punto.x, punto.y)
    const chip = s.locator('.muestra-chip:hover')
    await expect(chip).toHaveCSS('transform', 'matrix(1.04, 0, 0, 1.04, 0, -6)')
    await expect(chip.locator('.muestra-chip-linea')).toHaveCSS('opacity', '1')
    await page.waitForTimeout(1300)
    const frenada = await posicion(page, 0)
    await page.waitForTimeout(400)
    expect(Math.abs((await posicion(page, 0)) - frenada)).toBeLessThan(0.5)

    // Fuera de la sección desacelera hasta frenar.
    await page.mouse.move(0, 0)
    await page.waitForTimeout(1500)
    const fuera = await posicion(page, 1)
    await page.waitForTimeout(400)
    expect(Math.abs((await posicion(page, 1)) - fuera)).toBeLessThan(0.5)
  })

  test('el foco de teclado frena la fila y deja la ficha a la vista; Enter abre su placa', async ({
    page,
  }) => {
    await irALaSeccion(page)
    const s = seccion(page)
    const fila1 = s.getByRole('list', { name: 'Muestras de placas, fila 1' })
    const tercera = fila1.getByRole('link').nth(2)
    await tercera.focus()
    await page.waitForTimeout(500)
    const visible = await tercera.evaluate((a) => {
      const r = a.getBoundingClientRect()
      const v = a.closest('.muestrario-fila')!.getBoundingClientRect()
      return r.left >= v.left && r.right <= v.right
    })
    expect(visible).toBe(true)
    await expect(tercera).toHaveCSS('transform', 'matrix(1.04, 0, 0, 1.04, 0, -6)')
    const href = await tercera.getAttribute('href')
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(href!)
    await expect(page.locator('dialog[open]')).toBeVisible()
  })

  test('sin violaciones de axe', async ({ page }) => {
    await irALaSeccion(page)
    const { violations } = await analizarAxe(page)
    expect(violations.filter((v) => v.nodes.some((n) => n.html.includes('muestra')))).toEqual([])
  })
})

test.describe('Muestrario · mobile 390', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })

  test('se mueve solo a la vista, fichas de 120 px y sin scroll horizontal', async ({ page }) => {
    await irALaSeccion(page)
    await expect(seccion(page).locator('.muestrario-filas')).toHaveAttribute('data-animado', '')
    const inicial = await posicion(page, 1)
    await expect.poll(() => posicion(page, 1)).toBeGreaterThan(inicial + 5)
    const ancho = await seccion(page).locator('.muestra-chip').first().evaluate((a) => a.clientWidth)
    expect(ancho).toBe(120)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  })
})

test.describe('Muestrario · movimiento reducido', () => {
  test.use({ viewport: { width: 1024, height: 768 }, contextOptions: { reducedMotion: 'reduce' } })

  test('sin movimiento: una sola copia por fila, como carril con scroll manual', async ({ page }) => {
    await irALaSeccion(page)
    const s = seccion(page)
    const datos = await s.getByText(/diseños · /).boundingBox()
    await page.mouse.move(datos!.x + 5, datos!.y + 5)
    await page.waitForTimeout(800)
    await expect(s.locator('.muestrario-filas')).not.toHaveAttribute('data-animado', '')
    expect(await posicion(page, 0)).toBe(0)
    await expect(s.locator('[data-copia]').first()).toBeHidden()
    const desplazo = await s.locator('.muestrario-fila').first().evaluate((f) => {
      f.scrollBy({ left: 200, behavior: 'instant' })
      return f.scrollLeft > 0
    })
    expect(desplazo).toBe(true)
  })
})
