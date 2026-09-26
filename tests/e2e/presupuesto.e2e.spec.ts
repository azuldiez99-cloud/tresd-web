import AxeBuilder from '@axe-core/playwright'
import { type APIRequestContext, expect, type Page, test } from '@playwright/test'

import { cleanupTestUser, seedTestUser, testUser } from '../helpers/seedUser'

// /presupuesto y /contacto (Paso 3.6, docs/06 §11, docs/09 §4.1).

const MARCA = `E2E ${Date.now()}`
let token = ''

const axe = (page: Page) =>
  new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()

async function consultasDePrueba(request: APIRequestContext) {
  const r = await request.get(
    `/api/consultas?depth=0&limit=20&where[nombre][like]=${encodeURIComponent(MARCA)}`,
    { headers: { Authorization: `JWT ${token}` } },
  )
  return (await r.json()).docs as {
    id: number
    tipo: string
    nombre: string
    origen: string
    otroMueble: boolean
    tipologias: number[]
    mensaje?: string
    utm?: { source?: string; campaign?: string }
  }[]
}

async function completar(page: Page, nombre: string) {
  await page.getByLabel('Nombre', { exact: true }).fill(nombre)
  await page.getByLabel('Teléfono o WhatsApp').fill('299 555-0000')
  await page.getByLabel('Localidad').fill('Plottier')
  await page.getByRole('checkbox', { name: /Acepto que TRES D/ }).check()
}

test.beforeAll(async ({ request }) => {
  await seedTestUser()
  const r = await request.post('/api/users/login', {
    data: { email: testUser.email, password: testUser.password },
  })
  token = (await r.json()).token
})

test.afterAll(async ({ request }) => {
  for (const c of await consultasDePrueba(request))
    await request.delete(`/api/consultas/${c.id}`, { headers: { Authorization: `JWT ${token}` } })
  await cleanupTestUser()
})

test.describe('Presupuesto · desktop 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('desde una tipología: llega precargada, se envía y se guarda con origen y UTM; axe', async ({
    page,
    request,
  }) => {
    await page.goto(
      '/presupuesto?tipologia=cocinas&origen=%2Fmuebles-a-medida%2Fcocinas&utm_source=instagram&utm_campaign=otono',
    )
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pedí tu presupuesto')
    await expect(page.getByRole('checkbox', { name: 'Cocinas' })).toBeChecked()
    await expect(page.getByRole('heading', { name: 'Qué pasa después' })).toBeVisible()
    // El formulario es el cierre: el footer no repite el llamado.
    await expect(page.locator('.footer-llamado')).toBeHidden()
    expect((await axe(page)).violations).toEqual([])

    await page.getByRole('checkbox', { name: 'Otro mueble' }).check()
    await completar(page, `${MARCA} con JS`)
    await page.getByRole('button', { name: 'Enviar consulta' }).click()
    await expect(page.getByRole('heading', { name: /Recibimos tu consulta/ })).toBeFocused()

    const guardada = (await consultasDePrueba(request)).find((c) => c.nombre.endsWith('con JS'))
    expect(guardada).toMatchObject({
      tipo: 'particular',
      origen: '/muebles-a-medida/cocinas',
      otroMueble: true,
      utm: { source: 'instagram', campaign: 'otono' },
    })
    expect(guardada!.tipologias).toHaveLength(1)
  })

  test('"Otra consulta" pide el mensaje; con el mensaje se guarda como tipo "otra"', async ({
    page,
    request,
  }) => {
    await page.goto('/presupuesto')
    await page.getByRole('checkbox', { name: 'Otra consulta' }).check()
    await completar(page, `${MARCA} otra`)
    await page.getByRole('button', { name: 'Enviar consulta' }).click()
    const mensaje = page.getByLabel(/Contanos brevemente/)
    await expect(mensaje).toBeFocused()
    await expect(page.getByText(/Contanos tu consulta/)).toBeVisible()
    await mensaje.fill('Quiero ofrecer placas como proveedor.')
    await page.getByRole('button', { name: 'Enviar consulta' }).click()
    await expect(page.getByRole('heading', { name: /Recibimos tu consulta/ })).toBeVisible()
    const guardada = (await consultasDePrueba(request)).find((c) => c.nombre.endsWith('otra'))
    expect(guardada).toMatchObject({ tipo: 'otra', tipologias: [] })
  })
})

test.describe('Presupuesto · sin JavaScript', () => {
  test.use({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false })

  test('el servidor valida y guarda: funciona sin JS', async ({ page, request }) => {
    await page.goto('/presupuesto')
    await page.getByRole('button', { name: 'Enviar consulta' }).click()
    await expect(page.getByText(/Elegí al menos una opción/)).toBeVisible()
    await page.getByRole('checkbox', { name: 'Placares' }).check()
    await completar(page, `${MARCA} sin JS`)
    await page.getByRole('button', { name: 'Enviar consulta' }).click()
    await expect(page.getByRole('heading', { name: /Recibimos tu consulta/ })).toBeVisible()
    expect((await consultasDePrueba(request)).some((c) => c.nombre.endsWith('sin JS'))).toBe(true)
  })
})

test.describe('Contacto · desktop 1440', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('datos, zona de trabajo, botón a presupuesto y negocio local en el schema; axe', async ({
    page,
  }) => {
    await page.goto('/contacto')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Contacto')
    await expect(page.locator('main form')).toHaveCount(0) // sin formulario propio (D-022)
    await expect(page.getByRole('heading', { name: 'Río Negro', level: 3 })).toBeVisible()
    await expect(
      page.locator('main').getByRole('link', { name: 'Pedí tu presupuesto' }),
    ).toHaveAttribute('href', /^\/presupuesto/)
    const tipos = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((els) => els.map((e) => e.textContent).join(' '))
    expect(tipos).toContain('HomeAndConstructionBusiness')
    expect((await axe(page)).violations).toEqual([])
  })
})

test.describe('Presupuesto · mobile 360', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true })

  test('campos a lo ancho, sin scroll horizontal; axe', async ({ page }) => {
    await page.goto('/presupuesto')
    const nombre = page.getByLabel('Nombre', { exact: true })
    expect((await nombre.boundingBox())!.width).toBeGreaterThan(300)
    const ancho = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(ancho).toBeLessThanOrEqual(360)
    expect((await axe(page)).violations).toEqual([])
  })
})
