import { expect, test } from '@playwright/test'

// Landing para arquitectos y estudios (Paso 5.6, D-044).

test.describe('Arquitectos', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('mensaje, marcas confirmadas y un cierre que abre el presupuesto con el origen', async ({
    page,
  }) => {
    await page.goto('/arquitectos')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Muebles a medida para arquitectos',
    )
    await expect(page.locator('main')).toContainText('Häfele y Grupo Euro')
    await expect(page.locator('main')).toContainText('Faplac')
    const cierre = page.getByRole('link', { name: 'Consultá tu proyecto' })
    await expect(cierre).toHaveAttribute('href', '/presupuesto?origen=%2Farquitectos')
    // Página de ejemplo: fuera de los buscadores hasta validarla.
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  })

  test('el ítem "Arquitectos y estudios" de Servicios del home lleva a la landing', async ({
    page,
  }) => {
    await page.goto('/')
    const item = page.locator('main li').filter({ hasText: 'Arquitectos y estudios' })
    await expect(item.locator('a[href="/arquitectos"]')).toHaveCount(1)
  })
})
