import { expect, test } from '@playwright/test'

// Ritmo del home (Paso 2.11, docs/06 §2): fondos alternados y un solo cierre.

const SECUENCIA = [
  'imagen',
  'crema',
  'lino',
  'carbon',
  'crema',
  'lino',
  'nogal',
  'crema',
  'carbon',
  'cobre',
  'crema',
]

test.describe('Ritmo del home · 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('la secuencia de fondos es la de docs/06 §2 y nunca se repite un fondo seguido', async ({
    page,
  }) => {
    await page.goto('/')
    const fondos = await page
      .locator('main section')
      .evaluateAll((els) =>
        els.map((e) =>
          e.hasAttribute('data-header-sobre-imagen') ? 'imagen' : e.getAttribute('data-theme'),
        ),
      )
    expect(fondos).toEqual(SECUENCIA)
    for (let i = 1; i < fondos.length; i++) expect(fondos[i]).not.toBe(fondos[i - 1])
  })

  test('el footer no repite el llamado a presupuesto del final del home', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('.footer-llamado')).toBeHidden()
    // En páginas sin su propio llamado, la banda del footer sigue estando.
    await page.goto('/dev/estilos')
    await expect(page.locator('.footer-llamado')).toBeVisible()
  })

  test('ninguna sección pasa de 3,6 pantallas de alto (salvo la escena fija del proceso)', async ({
    page,
  }) => {
    await page.goto('/')
    const altos = await page
      .locator('main section')
      .evaluateAll((els) =>
        els
          .filter((e) => !e.querySelector('.proceso[data-fija]'))
          .map((e) => [e.getAttribute('aria-labelledby'), e.getBoundingClientRect().height]),
      )
    for (const [seccion, alto] of altos)
      expect(alto as number, String(seccion)).toBeLessThanOrEqual(900 * 3.6)
  })
})
