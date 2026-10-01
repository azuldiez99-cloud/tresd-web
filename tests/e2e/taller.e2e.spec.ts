import { expect, test } from '@playwright/test'

import { analizarAxe } from '../helpers/axe'

// Servicio de taller para carpinteros y profesionales (Paso 5.7, D-050).

test.describe('Servicio de taller', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('encabezado, "pegado de canto" en el texto y botones al formulario y a WhatsApp', async ({
    page,
  }) => {
    await page.goto('/servicio-de-taller')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Corte de placas a medida, pegado de canto y perforado',
    )
    const main = page.locator('main')
    await expect(main).toContainText('Nuestro taller, a disposición de tu proyecto.')
    // "Canteado" solo en la descripción para buscadores (D-050).
    await expect(main).not.toContainText(/cantead/i)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /canteado/)
    await expect(main.getByRole('link', { name: 'Enviá tu despiece' })).toHaveAttribute(
      'href',
      '/servicio-de-taller#pedir',
    )
    const whatsapp = main.getByRole('link', { name: /WhatsApp/ }).first()
    await expect(whatsapp).toHaveAttribute('href', /servicio%20de%20taller/)
    await expect(
      page.locator('header').getByRole('link', { name: 'Pedí tu presupuesto' }),
    ).toHaveAttribute('href', '#pedir')
    // Página de ejemplo: fuera de los buscadores hasta validarla.
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  })

  test('despiece de ejemplo en tabla, link al catálogo y formulario sin errores de axe', async ({
    page,
  }) => {
    await page.goto('/servicio-de-taller')
    await expect(page.getByRole('table', { name: /Ejemplo/ })).toBeVisible()
    await expect(page.locator('main a[href="/materiales"]').first()).toBeVisible()
    await expect(page.locator('#pedir')).toBeVisible()
    expect((await analizarAxe(page)).violations).toEqual([])
  })

  test('"Pedir corte en este material" abre el formulario con la placa elegida', async ({
    page,
  }) => {
    await page.goto('/materiales?placa=imperial-travertino')
    const link = page.getByRole('link', { name: /Pedir corte en este material/ })
    await expect(link).toHaveAttribute(
      'href',
      '/servicio-de-taller?placa=imperial-travertino#pedir',
    )
    await link.click()
    await expect(page).toHaveURL(/\/servicio-de-taller\?placa=imperial-travertino#pedir/)
    await expect(page.getByRole('combobox', { name: 'Placa 1' })).toHaveValue(/\d+/)
    await expect(
      page.getByRole('combobox', { name: 'Placa 1' }).locator('option:checked'),
    ).toHaveText('Travertino')
  })

  test('se llega desde el home, el submenú y el footer', async ({ page }) => {
    await page.goto('/')
    const item = page.locator('main li').filter({ hasText: 'Carpinteros y profesionales' })
    await expect(item.locator('a[href="/servicio-de-taller"]')).toHaveCount(1)
    await expect(
      page.getByRole('link', { name: 'Usá nuestro taller' }).filter({ visible: true }),
    ).toHaveAttribute('href', '/servicio-de-taller')
    await page.getByRole('button', { name: 'Muebles a medida' }).click()
    await expect(
      page.getByRole('link', { name: '¿Tenés tu despiece? Servicio de taller' }),
    ).toHaveAttribute('href', '/servicio-de-taller')
    await expect(
      page.locator('footer').getByRole('link', { name: 'Servicio de taller' }),
    ).toHaveAttribute('href', '/servicio-de-taller')
  })
})
