import AxeBuilder from '@axe-core/playwright'
import { type APIRequestContext, expect, type Page, test } from '@playwright/test'

import { cleanupTestUser, seedTestUser, testUser } from '../helpers/seedUser'

// Landing B2B y formulario de obra (Paso 3.2, docs/06 §6, docs/09 §4.2).

const MARCA = `E2E ${Date.now()}`
/** PNG de 1 × 1 px válido (el CMS valida la estructura de cada archivo). */
const PNG_1X1 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg=='
let token = ''

async function consultasDePrueba(request: APIRequestContext) {
  const r = await request.get(
    `/api/consultas?depth=0&limit=20&where[empresa][like]=${encodeURIComponent(MARCA)}`,
    { headers: { Authorization: `JWT ${token}` } },
  )
  return (await r.json()).docs as {
    id: number
    tipo: string
    empresa: string
    origen: string
    obra: { unidades: number; etapa: string }
    tipologias: number[]
    adjuntos: number[]
  }[]
}

async function completar(page: Page, empresa: string) {
  await page.getByLabel('Empresa').fill(empresa)
  await page.getByLabel('Nombre y cargo').fill('Ana Pérez, compras')
  await page.getByLabel('Teléfono o WhatsApp').fill('299 555-0000')
  await page.getByLabel('Cantidad de unidades').fill('40')
  await page.getByRole('checkbox', { name: 'Cocinas' }).check()
  await page.getByRole('radio', { name: 'En construcción' }).check()
  await page.getByRole('checkbox', { name: /Acepto que TRES D/ }).check()
}

test.beforeAll(async ({ request }) => {
  await seedTestUser()
  const r = await request.post('/api/users/login', {
    data: { email: testUser.email, password: testUser.password },
  })
  token = (await r.json()).token
})

// Lo que crean las pruebas se borra: consultas y adjuntos.
test.afterAll(async ({ request }) => {
  for (const c of await consultasDePrueba(request)) {
    for (const a of c.adjuntos ?? [])
      await request.delete(`/api/adjuntosConsultas/${a}`, {
        headers: { Authorization: `JWT ${token}` },
      })
    await request.delete(`/api/consultas/${c.id}`, { headers: { Authorization: `JWT ${token}` } })
  }
  await cleanupTestUser()
})

test.describe('Constructoras · desktop 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('responde capacidad, caso, proceso de obra y lleva a #cotizar; axe sin violaciones', async ({
    page,
  }) => {
    await page.goto('/constructoras')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Mobiliario para obras de múltiples unidades',
    )
    const titulos = await page.getByRole('heading', { level: 2 }).allTextContents()
    expect(titulos).toEqual(
      expect.arrayContaining([
        'Qué resolvemos en una obra',
        'Un mismo estándar en cada unidad.',
        'Un proyecto. 85 departamentos. Un mismo estándar.',
        'Cómo trabajamos con obras.',
        'Cotizá tu obra',
      ]),
    )
    // En esta página el CTA del header lleva al formulario (docs/09 §2).
    await expect(
      page.locator('header').getByRole('link', { name: 'Pedí tu presupuesto' }),
    ).toHaveAttribute('href', '#cotizar')
    // El formulario es el cierre: el footer no repite su llamado.
    await expect(page.locator('.footer-llamado')).toBeHidden()
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    expect(violations).toEqual([])
  })

  test('con JS: valida en el navegador, envía con un plano adjunto y se guarda en Consultas', async ({
    page,
    request,
  }) => {
    await page.goto('/constructoras#cotizar')
    await page.getByRole('button', { name: 'Enviar consulta' }).click()
    await expect(page.getByLabel('Empresa')).toBeFocused()
    await expect(page.getByText('Contanos el nombre de la empresa.')).toBeVisible()

    await completar(page, `${MARCA} con JS`)
    // Un PDF dañado: error en su campo, con el nombre, y lo escrito se conserva.
    await page.getByLabel(/Planos o fotos/).setInputFiles({
      name: 'plano-roto.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('%PDF-1.4 roto'),
    })
    await page.getByRole('button', { name: 'Enviar consulta' }).click()
    await expect(page.getByText(/No pudimos abrir «plano-roto.pdf»/)).toBeVisible()
    await expect(page.getByLabel('Empresa')).toHaveValue(`${MARCA} con JS`)

    // Con un archivo válido se guarda todo.
    await page.getByLabel(/Planos o fotos/).setInputFiles({
      name: 'planta-tipo.png',
      mimeType: 'image/png',
      buffer: Buffer.from(PNG_1X1, 'base64'),
    })
    await page.getByRole('button', { name: 'Enviar consulta' }).click()
    await expect(page.getByRole('heading', { name: 'Recibimos tu consulta, Ana.' })).toBeFocused()

    const guardada = (await consultasDePrueba(request)).find((c) => c.empresa.endsWith('con JS'))
    expect(guardada).toMatchObject({
      tipo: 'obra',
      origen: '/constructoras',
      obra: { unidades: 40, etapa: 'construccion' },
    })
    expect(guardada!.tipologias).toHaveLength(1)
    expect(guardada!.adjuntos).toHaveLength(1)
  })
})

test.describe('Constructoras · sin JavaScript', () => {
  test.use({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false })

  test('el servidor valida y guarda: el formulario funciona sin JS', async ({ page, request }) => {
    await page.goto('/constructoras')
    await page.getByRole('button', { name: 'Enviar consulta' }).click()
    await expect(page.getByText('Contanos el nombre de la empresa.')).toBeVisible()
    await expect(page.getByText('Dejanos un teléfono o un email para responderte.')).toBeVisible()

    await completar(page, `${MARCA} sin JS`)
    await page.getByRole('button', { name: 'Enviar consulta' }).click()
    await expect(page.getByRole('heading', { name: 'Recibimos tu consulta, Ana.' })).toBeVisible()
    expect((await consultasDePrueba(request)).some((c) => c.empresa.endsWith('sin JS'))).toBe(true)
  })
})

test.describe('Constructoras · mobile 360', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true })

  test('sin scroll horizontal y campos a lo ancho', async ({ page }) => {
    await page.goto('/constructoras')
    const empresa = page.getByLabel('Empresa')
    await empresa.scrollIntoViewIfNeeded()
    expect((await empresa.boundingBox())!.width).toBeGreaterThan(300)
    const ancho = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(ancho).toBeLessThanOrEqual(360)
  })
})
