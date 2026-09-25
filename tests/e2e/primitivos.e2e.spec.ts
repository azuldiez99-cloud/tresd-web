import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

// Guía interna /dev/estilos (solo existe en desarrollo): primitivos de UI del Paso 1.5.

test.describe('Primitivos de UI (/dev/estilos)', () => {
  test('la guía no tiene violaciones de accesibilidad (axe, WCAG AA)', async ({ page }) => {
    await page.goto('/dev/estilos')
    await expect(page.getByRole('heading', { name: 'Primitivos', level: 2 })).toBeVisible()
    const resultados = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect(resultados.violations).toEqual([])
  })

  test('Dialog: foco adentro, Tab no se escapa, Esc cierra y el foco vuelve al botón', async ({
    page,
  }) => {
    await page.goto('/dev/estilos')
    const disparador = page.getByRole('button', { name: 'Dialog', exact: true })
    await disparador.focus()
    await page.keyboard.press('Enter')

    const dialogo = page.getByRole('dialog', { name: 'Dialog de muestra' })
    await expect(dialogo).toBeVisible()
    await expect(page.locator('html')).toHaveCSS('overflow', 'hidden')

    // Con showModal() el resto de la página queda inerte: Tab recorre el dialog y, al final, puede
    // pasar a la interfaz del navegador (body), pero nunca a contenido de la página detrás.
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press('Tab')
      const fuera = await dialogo.evaluate((d) => {
        const activo = document.activeElement
        return activo !== null && activo !== document.body && !d.contains(activo)
      })
      expect(fuera).toBe(false)
    }
    await expect(dialogo.getByRole('button', { name: 'Cerrar' })).toBeVisible()

    await page.keyboard.press('Escape')
    await expect(dialogo).toBeHidden()
    await expect(disparador).toBeFocused()
  })

  test('Sheet: el botón Cerrar lo cierra y devuelve el foco', async ({ page }) => {
    await page.goto('/dev/estilos')
    const disparador = page.getByRole('button', { name: 'Sheet · derecha' })
    await disparador.click()
    const panel = page.getByRole('dialog', { name: 'Filtros' })
    await expect(panel).toBeVisible()
    await panel.getByRole('button', { name: 'Cerrar' }).click()
    await expect(panel).toBeHidden()
    await expect(disparador).toBeFocused()
  })

  test('a 360 px no hay scroll horizontal', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 })
    await page.goto('/dev/estilos')
    const desborde = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(desborde).toBeLessThanOrEqual(0)
  })
})
