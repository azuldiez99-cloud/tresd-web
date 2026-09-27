import { type APIRequestContext, expect, test } from '@playwright/test'

import { cleanupTestUser, seedTestUser, testUser } from '../helpers/seedUser'

// Prueba de editabilidad de docs/12 §5 (Paso 4.6): cambiar desde el CMS un titular, una foto, un
// proyecto, una placa, el WhatsApp y un meta title, y verlo publicado sin tocar código. Va por la
// API REST del servidor (la misma que usa /admin): corren los mismos hooks de revalidación. Cada
// cambio se revierte al final, pase o no la prueba.

type Doc = Record<string, unknown> & { id?: number }

let token = ''
const auth = () => ({ Authorization: `JWT ${token}` })

async function leer(request: APIRequestContext, ruta: string): Promise<Doc> {
  const r = await request.get(`/api${ruta}`, { headers: auth() })
  expect(r.ok(), ruta).toBe(true)
  return (await r.json()) as Doc
}

async function escribir(request: APIRequestContext, ruta: string, data: Doc, global = false) {
  const r = global
    ? await request.post(`/api/globals${ruta}`, { headers: auth(), data })
    : await request.patch(`/api${ruta}`, { headers: auth(), data })
  expect(r.ok(), `${ruta}: ${r.status()} ${await r.text()}`).toBe(true)
}

async function primero(request: APIRequestContext, coleccion: string, slug: string): Promise<Doc> {
  const r = (await leer(request, `/${coleccion}?where[slug][equals]=${slug}&depth=0&limit=1`)) as {
    docs: Doc[]
  }
  expect(r.docs[0], `${coleccion}/${slug}`).toBeTruthy()
  return r.docs[0]!
}

test.describe('Editabilidad desde el CMS (docs/12 §5)', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test.beforeAll(async ({ request }) => {
    await seedTestUser()
    const r = await request.post('/api/users/login', {
      data: { email: testUser.email, password: testUser.password },
    })
    token = ((await r.json()) as { token: string }).token
  })

  test.afterAll(async () => {
    await cleanupTestUser()
  })

  test('titular y foto del home', async ({ page, request }) => {
    const home = await leer(request, '/globals/home?depth=0')
    const layout = home.layout as (Doc & { blockType: string; titular?: string; media?: number })[]
    const hero = layout.find((b) => b.blockType === 'hero')!
    const media = (await leer(
      request,
      '/media?depth=0&limit=5&where[id][not_equals]=' + hero.media,
    )) as {
      docs: (Doc & { url: string })[]
    }
    const otra = media.docs.find((m) => /\.(png|jpe?g|webp)$/.test(m.url))!
    try {
      const nuevo = layout.map((b) =>
        b === hero ? { ...b, titular: 'Titular editado desde el CMS.', media: otra.id } : b,
      )
      await escribir(request, '/home', { layout: nuevo }, true)
      await page.goto('/')
      await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName(
        'Titular editado desde el CMS.',
      )
      const archivo = otra.url.split('/').pop()!
      await expect(page.locator('.hero-imagen img')).toHaveAttribute(
        'src',
        new RegExp(encodeURIComponent(archivo).replace(/\./g, '\\.')),
      )
    } finally {
      await escribir(request, '/home', { layout }, true)
    }
  })

  test('proyecto y placa', async ({ page, request }) => {
    const proyecto = await primero(request, 'proyectos', 'ejemplo-oficina')
    const placa = (await leer(request, '/materiales?depth=0&limit=1&sort=nombre')) as {
      docs: (Doc & { nombre: string })[]
    }
    const p = placa.docs[0]!
    try {
      await escribir(request, `/proyectos/${proyecto.id}`, { titulo: 'Oficina editada' })
      await escribir(request, `/materiales/${p.id}`, { nombre: 'Placa editada 99' })
      await page.goto('/proyectos/ejemplo-oficina')
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Oficina editada')
      await page.goto('/materiales')
      await expect(page.getByText('Placa editada 99')).toBeVisible()
    } finally {
      await escribir(request, `/proyectos/${proyecto.id}`, { titulo: proyecto.titulo })
      await escribir(request, `/materiales/${p.id}`, { nombre: p.nombre })
    }
  })

  test('WhatsApp y meta title', async ({ page, request }) => {
    const contacto = await leer(request, '/globals/contacto?depth=0')
    const whatsapp = contacto.whatsapp as Doc & { valor: string }
    const pagina = await primero(request, 'paginas', 'contacto')
    const meta = pagina.meta as Doc
    try {
      await escribir(
        request,
        '/contacto',
        { whatsapp: { ...whatsapp, valor: '5492990000000' } },
        true,
      )
      await escribir(request, `/paginas/${pagina.id}`, {
        meta: { ...meta, title: 'Contacto editado' },
      })
      await page.goto('/contacto')
      await expect(page).toHaveTitle(/^Contacto editado/)
      await expect(page.locator('header a[href*="wa.me/5492990000000"]').first()).toBeAttached()
    } finally {
      await escribir(request, '/contacto', { whatsapp }, true)
      await escribir(request, `/paginas/${pagina.id}`, { meta })
    }
  })
})
