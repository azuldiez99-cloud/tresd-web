import { expect, type Page, test } from '@playwright/test'

// Proceso (Paso 2.8): línea que une los pasos y se dibuja con el scroll; escena fija en desktop.

const recorrido = (page: Page) => page.locator('.proceso')
const pasos = (page: Page) => page.locator('.proceso-paso')

async function irA(page: Page, fraccion: number) {
  await recorrido(page).evaluate((el, f) => {
    const arriba = el.getBoundingClientRect().top + window.scrollY
    const tramo = (el as HTMLElement).offsetHeight - window.innerHeight
    window.scrollTo({ top: arriba + tramo * f, behavior: 'instant' })
  }, fraccion)
}

const estados = (page: Page) =>
  pasos(page).evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.estado))

test.describe('Proceso · desktop 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('el escenario queda fijo y el scroll avanza la línea paso a paso, en los dos sentidos', async ({
    page,
  }) => {
    await page.goto('/')
    await expect(recorrido(page)).toHaveAttribute('data-fija', 'true')
    const escenario = page.locator('.proceso-escenario')

    await irA(page, 0)
    await expect.poll(() => estados(page)).toEqual(['hecho', ...Array(4).fill('pendiente')])
    const y0 = (await escenario.boundingBox())!.y

    await irA(page, 0.5)
    await expect
      .poll(() => estados(page))
      .toEqual(['hecho', 'hecho', 'hecho', 'pendiente', 'pendiente'])
    expect(Math.abs((await escenario.boundingBox())!.y - y0)).toBeLessThan(1)

    await irA(page, 1)
    await expect.poll(() => estados(page)).toEqual(Array(5).fill('hecho'))

    await irA(page, 0.2)
    await expect.poll(() => estados(page)).toEqual(['hecho', ...Array(4).fill('pendiente')])
  })
})

test.describe('Proceso · movimiento reducido', () => {
  test.use({ viewport: { width: 1440, height: 900 } })
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
  })

  test('todos los pasos visibles, línea completa y sin escena fija', async ({ page }) => {
    await page.goto('/')
    await recorrido(page).scrollIntoViewIfNeeded()
    await expect(recorrido(page)).not.toHaveAttribute('data-fija', /.*/)
    await expect.poll(() => estados(page)).toEqual(Array(5).fill('hecho'))
    await expect(page.locator('.proceso-escenario')).not.toHaveCSS('position', 'sticky')
    const trazos = await page
      .locator('.proceso-trazo')
      .evaluateAll((els) => els.map((e) => getComputedStyle(e).transform))
    expect(trazos.every((t) => t === 'none' || t === 'matrix(1, 0, 0, 1, 0, 0)')).toBe(true)
  })
})

test.describe('Proceso · mobile 360', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true })

  test('lista vertical: los pasos se completan al bajar y quedan; sin scroll horizontal', async ({
    page,
  }) => {
    await page.goto('/')
    await expect(recorrido(page)).not.toHaveAttribute('data-fija', /.*/)
    await pasos(page).first().scrollIntoViewIfNeeded()
    await expect.poll(async () => (await estados(page)).at(-1)).toBe('pendiente')

    await pasos(page)
      .last()
      .evaluate((e) => e.scrollIntoView({ block: 'start' }))
    await expect.poll(() => estados(page)).toEqual(Array(5).fill('hecho'))

    // Al volver a subir no se ocultan.
    await pasos(page)
      .first()
      .evaluate((e) => e.scrollIntoView({ block: 'end' }))
    await expect.poll(() => estados(page)).toEqual(Array(5).fill('hecho'))

    const ancho = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(ancho).toBeLessThanOrEqual(360)
  })
})
