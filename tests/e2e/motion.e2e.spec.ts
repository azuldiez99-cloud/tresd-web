import { expect, type Locator, type Page, test } from '@playwright/test'

// Infraestructura de movimiento (Paso 1.8) sobre la guía interna /dev/estilos#movimiento.

/** Desplazamiento vertical actual de la capa del parallax, en px (0 si no hay transform). */
async function desplazamientoCapa(capa: Locator): Promise<number> {
  return capa.evaluate((el) => {
    const t = getComputedStyle(el).transform
    return t === 'none' ? 0 : new DOMMatrixReadOnly(t).m42
  })
}

/** Lleva el scroll a que el borde superior del elemento quede en `fraccion` de la pantalla. */
async function scrollearA(page: Page, elemento: Locator, fraccion: number) {
  await elemento.evaluate((el, f) => {
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top - window.innerHeight * f, behavior: 'instant' })
  }, fraccion)
  // Un par de frames para que el scroll-timeline (o el respaldo en JS) se actualice.
  await page.evaluate(
    () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
  )
}

test.describe('Movimiento · desktop', () => {
  test('Reveal: oculto debajo de la pantalla, aparece al entrar', async ({ page }) => {
    await page.goto('/dev/estilos')
    const bloque = page.locator('.reveal', { hasText: 'Titular que entra al hacer scroll' })
    await expect(bloque).toHaveAttribute('data-reveal', 'oculto')
    await expect(bloque).toHaveCSS('opacity', '0')

    await scrollearA(page, bloque, 0.4)
    await expect(bloque).toHaveAttribute('data-reveal', 'visible')
    await expect(bloque).toHaveCSS('opacity', '1')
    await expect(bloque).toHaveCSS('transform', 'none')
  })

  test('Parallax: la imagen se mueve con el scroll, como mucho 4 % para cada lado', async ({
    page,
  }) => {
    await page.goto('/dev/estilos')
    const marco = page.locator('.parallax').first()
    const capa = marco.locator('.parallax-capa')

    await scrollearA(page, marco, 0.9)
    const alEntrar = await desplazamientoCapa(capa)
    await scrollearA(page, marco, 0.1)
    const alSalir = await desplazamientoCapa(capa)

    const alto = (await marco.boundingBox())?.height ?? 0
    expect(alSalir).toBeGreaterThan(alEntrar)
    expect(Math.abs(alEntrar)).toBeLessThanOrEqual(alto * 0.04 + 1)
    expect(Math.abs(alSalir)).toBeLessThanOrEqual(alto * 0.04 + 1)
  })
})

test.describe('Movimiento · navegador sin scroll-timeline', () => {
  test('el respaldo en JS mueve la capa igual que el CSS', async ({ page }) => {
    // Simula Firefox: CSS.supports niega view() y la animación CSS queda anulada.
    await page.addInitScript(() => {
      const original = CSS.supports.bind(CSS)
      CSS.supports = ((...args: [string, string?]) =>
        args[0].startsWith('animation-timeline')
          ? false
          : original(...(args as [string]))) as typeof CSS.supports
      document.addEventListener('DOMContentLoaded', () => {
        const estilo = document.createElement('style')
        estilo.textContent = '.parallax-capa { animation: none !important; }'
        document.head.append(estilo)
      })
    })
    await page.goto('/dev/estilos')
    const marco = page.locator('.parallax').first()
    const capa = marco.locator('.parallax-capa')

    await scrollearA(page, marco, 0.9)
    await expect.poll(() => capa.evaluate((el) => el.style.transform)).not.toBe('')
    const alEntrar = await desplazamientoCapa(capa)
    await scrollearA(page, marco, 0.1)
    const alSalir = await desplazamientoCapa(capa)

    const alto = (await marco.boundingBox())?.height ?? 0
    expect(alSalir).toBeGreaterThan(alEntrar)
    expect(Math.abs(alSalir)).toBeLessThanOrEqual(alto * 0.04 + 1)
  })
})

test.describe('Movimiento · reducido', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
  })

  test('sin parallax: la capa queda quieta y del tamaño del marco', async ({ page }) => {
    await page.goto('/dev/estilos')
    const marco = page.locator('.parallax').first()
    const capa = marco.locator('.parallax-capa')
    for (const fraccion of [0.9, 0.5, 0.1]) {
      await scrollearA(page, marco, fraccion)
      expect(await desplazamientoCapa(capa)).toBe(0)
    }
    expect(await capa.boundingBox()).toEqual(await marco.boundingBox())
  })

  test('Reveal sin desplazamiento: solo un fundido corto', async ({ page }) => {
    await page.goto('/dev/estilos')
    const bloque = page.locator('.reveal', { hasText: 'Titular que entra al hacer scroll' })
    await expect(bloque).toHaveAttribute('data-reveal', 'oculto')
    await expect(bloque).toHaveCSS('transform', 'none')

    const recorte = page.locator('.reveal[data-reveal-tipo="recorte"]')
    await expect(recorte).toHaveAttribute('data-reveal', 'oculto')
    await expect(recorte).toHaveCSS('clip-path', 'inset(0px)')

    await scrollearA(page, bloque, 0.4)
    await expect(bloque).toHaveCSS('opacity', '1')
    await expect(bloque).toHaveCSS('transition-duration', '0.15s')
  })

  test('el scroll por anclas es instantáneo', async ({ page }) => {
    await page.goto('/dev/estilos')
    await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
  })
})

test.describe('Movimiento · mobile', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('sin parallax en mobile', async ({ page }) => {
    await page.goto('/dev/estilos')
    const marco = page.locator('.parallax').first()
    const capa = marco.locator('.parallax-capa')
    await scrollearA(page, marco, 0.1)
    expect(await desplazamientoCapa(capa)).toBe(0)
  })
})
