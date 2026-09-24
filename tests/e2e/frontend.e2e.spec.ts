import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test.describe('Frontend', () => {
  test('el inicio responde, está en español de Argentina y tiene un H1', async ({ page }) => {
    const response = await page.goto('/')
    expect(response?.status()).toBe(200)
    await expect(page.locator('html')).toHaveAttribute('lang', 'es-AR')
    await expect(page.locator('h1')).toHaveCount(1)
  })

  test('el inicio no tiene violaciones de accesibilidad (axe, WCAG AA)', async ({ page }) => {
    await page.goto('/')
    const resultados = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    expect(resultados.violations).toEqual([])
  })
})
