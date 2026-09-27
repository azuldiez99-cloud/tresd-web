import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, test } from '@playwright/test'

// Auditoría de accesibilidad del sitio entero (Paso 4.2, docs/10 §1): axe en todas las rutas y
// estados, primer Tab al skip link y áreas táctiles de 44 px en mobile. Cada spec de página ya
// corre axe en su ruta; este las junta para que ninguna quede afuera.

const RUTAS = [
  '/',
  '/muebles-a-medida',
  '/muebles-a-medida/cocinas',
  '/constructoras',
  '/proyectos',
  '/proyectos/edificio-85-departamentos',
  '/materiales',
  '/nosotros',
  '/fabricacion',
  '/presupuesto',
  '/contacto',
  '/politica-de-privacidad',
  '/no-existe',
]

/**
 * axe mide colores: en plena transición (una frase del Proceso que se desvanece al hidratar) vería
 * un contraste intermedio que nadie lee. Espera a que terminen las transiciones y animaciones
 * finitas; las atadas al scroll (parallax) no terminan nunca y no cuentan.
 */
const axe = async (page: Page) => {
  await page.waitForFunction(() =>
    document
      .getAnimations()
      .every((a) => a.timeline !== document.timeline || a.playState !== 'running'),
  )
  return new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
}

/** Controles con zona de toque menor a 44 px (la capa de .area-tactil cuenta; los links dentro de un texto, no). */
const tactilesChicos = (page: Page) =>
  page.evaluate(() =>
    [
      ...document.querySelectorAll<HTMLElement>(
        'a[href],button,input:not([type=hidden]),select,textarea,summary',
      ),
    ]
      .filter((el) => {
        const r = el.getBoundingClientRect()
        const cs = getComputedStyle(el)
        if (!r.width || !r.height || cs.visibility === 'hidden') return false
        if (el.closest('.sr-only, p, [aria-hidden="true"]')) return false
        // Tarjeta entera como link (el ::after cubre la tarjeta).
        const despues = getComputedStyle(el, '::after')
        if (despues.content !== 'none' && despues.position === 'absolute') return false
        // Casillas: la zona es la etiqueta que las envuelve.
        const zona = el.matches('input[type=checkbox],input[type=radio]')
          ? (el.closest('label')?.getBoundingClientRect() ?? r)
          : r
        let alto = zona.height
        let ancho = zona.width
        const antes = getComputedStyle(el, '::before')
        if (antes.content !== 'none' && antes.position === 'absolute') {
          alto = Math.max(alto, r.height - parseFloat(antes.top) - parseFloat(antes.bottom))
          ancho = Math.max(ancho, r.width - parseFloat(antes.left) - parseFloat(antes.right))
        }
        return alto < 43.5 || ancho < 43.5
      })
      .map(
        (el) => `${el.tagName} "${(el.getAttribute('aria-label') ?? el.textContent ?? '').trim()}"`,
      ),
  )

test.describe('Accesibilidad · desktop 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('axe sin violaciones en todas las rutas; el primer Tab es "Saltar al contenido"', async ({
    page,
  }) => {
    for (const ruta of RUTAS) {
      await page.goto(ruta)
      expect((await axe(page)).violations, ruta).toEqual([])
      await page.keyboard.press('Tab')
      await expect(page.locator(':focus'), ruta).toHaveText(/Saltar al contenido/)
    }
  })

  test('estados abiertos: submenú, ficha de placa y formulario con errores', async ({ page }) => {
    await page.goto('/')
    await page
      .getByRole('navigation', { name: 'Principal' })
      .getByRole('button', { name: 'Muebles a medida' })
      .click()
    expect((await axe(page)).violations).toEqual([])

    await page.goto('/materiales')
    await page.locator('.catalogo-grilla a, .catalogo-grilla button').first().click()
    await expect(page.locator('dialog[open]')).toBeVisible()
    expect((await axe(page)).violations).toEqual([])

    await page.goto('/presupuesto')
    await page.getByRole('button', { name: 'Enviar consulta' }).click()
    await expect(page.locator('#nombre')).toHaveAttribute('aria-invalid', 'true')
    expect((await axe(page)).violations).toEqual([])
    // El email también escucha "dejanos al menos uno de los dos" y el error de contacto.
    await expect(page.locator('#email')).toHaveAttribute('aria-describedby', /telefono-error/)
  })
})

test.describe('Accesibilidad · mobile 360', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true })

  test('axe sin violaciones y zonas de toque de 44 px en todas las rutas y con el menú abierto', async ({
    page,
  }) => {
    for (const ruta of RUTAS) {
      await page.goto(ruta)
      expect((await axe(page)).violations, ruta).toEqual([])
      expect(await tactilesChicos(page), ruta).toEqual([])
    }
    await page.goto('/')
    await page.getByRole('button', { name: 'Menú' }).click()
    await expect(page.getByRole('dialog', { name: 'Menú' })).toBeVisible()
    expect((await axe(page)).violations).toEqual([])
    expect(await tactilesChicos(page)).toEqual([])
  })

  // 320 (reflow, WCAG 1.4.10), tablet vertical y celular apaisado (QA del Paso 4.4, docs/10 §2).
  for (const vista of [
    { width: 320, height: 640 },
    { width: 820, height: 1180 },
    { width: 844, height: 390 },
  ]) {
    test(`a ${vista.width} × ${vista.height} ninguna ruta scrollea en horizontal`, async ({
      page,
    }) => {
      await page.setViewportSize(vista)
      for (const ruta of RUTAS) {
        await page.goto(ruta)
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
          ruta,
        ).toBeLessThanOrEqual(vista.width)
      }
    })
  }
})
