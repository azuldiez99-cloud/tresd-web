import AxeBuilder from '@axe-core/playwright'
import { expect, test, type APIRequestContext, type Page } from '@playwright/test'

import { cleanupTestUser, seedTestUser, testUser } from '../helpers/seedUser'

// Paso 1.6: header, navegación, menú mobile, footer, skip link y WhatsApp.

const ETIQUETAS_AXE = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

async function sinViolaciones(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(ETIQUETAS_AXE).analyze()
  expect(violations).toEqual([])
}

test.describe('Layout · desktop', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('el primer Tab enfoca "Saltar al contenido" y lleva al main', async ({ page }) => {
    await page.goto('/')
    const saltar = page.getByRole('link', { name: 'Saltar al contenido' })
    const fuera = await saltar.evaluate((el) => el.getBoundingClientRect().bottom <= 0)
    expect(fuera).toBe(true)
    await page.keyboard.press('Tab')
    await expect(saltar).toBeFocused()
    await expect(saltar).toBeInViewport()
    await page.keyboard.press('Enter')
    await expect(page.locator('main#contenido')).toBeFocused()
  })

  test('header y footer tienen los links del CMS', async ({ page }) => {
    await page.goto('/')
    const nav = page.getByRole('navigation', { name: 'Principal' })
    for (const texto of ['Constructoras', 'Proyectos', 'Materiales', 'Fabricación', 'Contacto'])
      await expect(nav.getByRole('link', { name: texto, exact: true })).toBeVisible()
    await expect(nav.getByRole('link', { name: 'Nosotros' })).toHaveCount(0)
    await expect(
      page.getByRole('banner').getByRole('link', { name: /Pedí tu presupuesto/ }),
    ).toHaveAttribute('href', '/presupuesto?origen=%2F')
    const pie = page.getByRole('navigation', { name: 'Pie de página' })
    await expect(pie.getByRole('link', { name: 'Cocinas' })).toHaveAttribute(
      'href',
      '/muebles-a-medida/cocinas',
    )
    await expect(
      page.getByRole('contentinfo').getByRole('link', { name: 'Política de privacidad' }),
    ).toBeVisible()
  })

  test('submenú: se abre con teclado, Esc lo cierra y el foco vuelve al botón', async ({
    page,
  }) => {
    await page.goto('/')
    const boton = page.getByRole('button', { name: 'Muebles a medida' })
    await boton.focus()
    await page.keyboard.press('Enter')
    await expect(boton).toHaveAttribute('aria-expanded', 'true')
    const cocinas = page.getByRole('banner').getByRole('link', { name: 'Cocinas' })
    await expect(cocinas).toBeVisible()
    await page.keyboard.press('Tab')
    await expect(cocinas).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(boton).toHaveAttribute('aria-expanded', 'false')
    await expect(boton).toBeFocused()
    await expect(cocinas).toBeHidden()
  })

  test('sin violaciones de accesibilidad, con el submenú abierto también', async ({ page }) => {
    await page.goto('/')
    await sinViolaciones(page)
    await page.getByRole('button', { name: 'Muebles a medida' }).click()
    await sinViolaciones(page)
  })

  test('en desktop no hay WhatsApp flotante; el header tiene acceso directo', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('.whatsapp-flotante')).toBeHidden()
    await expect(
      page.getByRole('banner').getByRole('link', { name: /Escribir por WhatsApp/ }),
    ).toBeVisible()
  })
})

test.describe('Layout · mobile', () => {
  test.use({ viewport: { width: 360, height: 740 } })

  test('menú a pantalla completa: foco adentro, Esc cierra y devuelve el foco', async ({
    page,
  }) => {
    await page.goto('/')
    const menu = page.getByRole('button', { name: 'Menú' })
    await menu.click()
    const dialogo = page.getByRole('dialog', { name: 'Menú' })
    await expect(dialogo).toBeVisible()
    await expect(dialogo.getByRole('link', { name: 'Nosotros' })).toBeVisible()
    await expect(dialogo.getByRole('link', { name: /Pedí tu presupuesto/ })).toBeVisible()
    await sinViolaciones(page)
    await page.keyboard.press('Escape')
    await expect(dialogo).toBeHidden()
    await expect(menu).toBeFocused()
  })

  test('elegir un link del menú navega y lo cierra', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Menú' }).click()
    const dialogo = page.getByRole('dialog', { name: 'Menú' })
    await dialogo.getByRole('button', { name: 'Muebles a medida' }).click()
    await dialogo.getByRole('link', { name: 'Ver todo' }).click()
    await expect(page).toHaveURL(/\/muebles-a-medida$/)
    await expect(dialogo).toBeHidden()
  })

  test('sin scroll horizontal y sin violaciones de accesibilidad', async ({ page }) => {
    await page.goto('/')
    const desborde = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(desborde).toBeLessThanOrEqual(0)
    await sinViolaciones(page)
  })

  test('WhatsApp flotante: aparece al bajar y se esconde sobre el footer', async ({ page }) => {
    await page.goto('/dev/estilos')
    const flotante = page.getByRole('link', { name: /Escribir por WhatsApp/ })
    await expect(flotante).toBeHidden()
    await page.evaluate(() => window.scrollTo(0, 1500))
    await expect(flotante).toBeVisible()
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await expect(flotante).toBeHidden()
  })
})

// Cambiar un link desde el admin se refleja sin redeploy. Contra `next dev` las lecturas no se
// cachean; contra un build (`pnpm start`) este test prueba la revalidación por tags.
test.describe('Revalidación', () => {
  let token = ''

  async function guardarNavegacion(request: APIRequestContext, data: unknown) {
    const r = await request.post('/api/globals/navegacion', {
      headers: { Authorization: `JWT ${token}` },
      data,
    })
    expect(r.ok()).toBe(true)
  }

  test.beforeAll(async ({ request }) => {
    await seedTestUser()
    const r = await request.post('/api/users/login', {
      data: { email: testUser.email, password: testUser.password },
    })
    token = (await r.json()).token
  })

  test.afterAll(async () => {
    await cleanupTestUser()
  })

  test('un cambio de texto en Navegación aparece en el header', async ({ page, request }) => {
    const original = await (
      await request.get('/api/globals/navegacion?depth=0', {
        headers: { Authorization: `JWT ${token}` },
      })
    ).json()
    const items = structuredClone(original.items) as { label: string }[]
    const indice = items.findIndex((i) => i.label === 'Proyectos')
    expect(indice).toBeGreaterThan(-1)
    items[indice]!.label = 'Obras hechas'

    try {
      await guardarNavegacion(request, { items })
      await page.setViewportSize({ width: 1440, height: 900 })
      await page.goto('/')
      await expect(
        page
          .getByRole('navigation', { name: 'Principal' })
          .getByRole('link', { name: 'Obras hechas' }),
      ).toBeVisible()
    } finally {
      await guardarNavegacion(request, { items: original.items })
    }
  })
})
