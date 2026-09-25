import { expect, test, type Page } from '@playwright/test'

import { login } from '../helpers/login'
import { cleanupTestUser, seedTestUser, testUser } from '../helpers/seedUser'

// Paso 1.3: cada tipo de contenido se puede crear o editar desde /admin (en español).
const COLECCIONES = [
  'paginas',
  'tipologias',
  'proyectos',
  'testimonios',
  'materiales',
  'categoriasMaterial',
  'acabadosMaterial',
  'consultas',
  'media',
  'users',
  'redirects',
]

const GLOBALS = ['home', 'contacto', 'navegacion', 'footer', 'ajustes']

test.describe('Panel de administración', () => {
  let page: Page

  test.beforeAll(async ({ browser }) => {
    await seedTestUser()
    const context = await browser.newContext()
    page = await context.newPage()
    await login({ page, user: testUser })
  })

  test.afterAll(async () => {
    await cleanupTestUser()
  })

  test('muestra el panel en español', async () => {
    await page.goto('/admin')
    await expect(page.locator('span[title="Panel de Control"]').first()).toBeVisible()
  })

  for (const coleccion of COLECCIONES) {
    test(`abre el formulario de alta de ${coleccion}`, async () => {
      await page.goto(`/admin/collections/${coleccion}/create`)
      await expect(page).toHaveURL(new RegExp(`/admin/collections/${coleccion}/`))
      await expect(page.locator('form').first()).toBeVisible()
      await expect(page.getByText(/error|no encontrado|not found/i)).toHaveCount(0)
    })
  }

  for (const global of GLOBALS) {
    test(`abre el global ${global}`, async () => {
      await page.goto(`/admin/globals/${global}`)
      await expect(page.locator('form').first()).toBeVisible()
    })
  }
})
