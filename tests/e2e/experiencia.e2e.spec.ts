import { expect, type Page, test } from '@playwright/test'

// Experiencia / proyectos (Paso 2.4): P-STRIP con scroll nativo, botones y teclado.

const tira = (page: Page) => page.getByRole('list', { name: 'Proyectos entregados.' })
const scroll = (page: Page) => tira(page).evaluate((el) => el.scrollLeft)

test.describe('Experiencia · desktop 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('botones anterior/siguiente: avanzan un proyecto y se deshabilitan en los extremos', async ({
    page,
  }) => {
    await page.goto('/')
    await tira(page).scrollIntoViewIfNeeded()
    const anterior = page.getByRole('button', { name: 'Anterior' })
    const siguiente = page.getByRole('button', { name: 'Siguiente' })
    await expect(anterior).toBeDisabled()
    await expect(siguiente).toBeEnabled()

    await siguiente.click()
    await expect.poll(() => scroll(page)).toBeGreaterThan(100)
    await expect(anterior).toBeEnabled()

    // Cada click espera a que el scroll suave avance: si no, el botón puede deshabilitarse entre
    // el chequeo y el click (llegó al final) y el click queda esperando.
    for (let i = 0; i < 5 && (await siguiente.isEnabled()); i++) {
      const antes = await scroll(page)
      await siguiente.click({ timeout: 5000 }).catch(() => undefined)
      await expect.poll(() => scroll(page)).toBeGreaterThan(antes)
    }
    await expect(siguiente).toBeDisabled()
  })

  test('con foco en la tira, las flechas del teclado la recorren (sin tocar el scroll vertical)', async ({
    page,
  }) => {
    await page.goto('/')
    // Se ubica la tira sin animación y se enfoca sin mover la página (el scroll suave del foco
    // cambiaría scrollY después de medirlo).
    await tira(page).evaluate((el) => {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 200,
        behavior: 'instant',
      })
      ;(el as HTMLElement).focus({ preventScroll: true })
    })
    const y = await page.evaluate(() => window.scrollY)
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('ArrowRight')
    await expect.poll(() => scroll(page)).toBeGreaterThan(0)
    expect(await page.evaluate(() => window.scrollY)).toBe(y)
  })

  test('el aviso de imágenes ilustrativas acompaña a los proyectos conceptuales', async ({
    page,
  }) => {
    await page.goto('/')
    await expect(
      tira(page).getByText('Imágenes ilustrativas. Fotos del proyecto próximamente.').first(),
    ).toBeVisible()
  })
})

test.describe('Experiencia · mobile 360', () => {
  test.use({ viewport: { width: 360, height: 740 } })

  test('asoma el proyecto siguiente y la página no scrollea en horizontal', async ({ page }) => {
    await page.goto('/')
    const primero = tira(page).getByRole('listitem').first()
    await primero.scrollIntoViewIfNeeded()
    const caja = await primero.boundingBox()
    expect(caja!.width).toBeLessThan(300)
    await expect(tira(page).getByRole('listitem').nth(1)).toBeInViewport()
    const ancho = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(ancho).toBeLessThanOrEqual(360)
  })
})
