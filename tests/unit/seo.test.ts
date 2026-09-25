import { beforeEach, describe, expect, it, vi } from 'vitest'

import { armarSitemap, entraAlSitemap } from '@/lib/seo/sitemap'
import { recortar } from '@/lib/seo/texto'
import {
  schemaMigas,
  schemaNegocioLocal,
  schemaOrganizacion,
  schemaSitioWeb,
  telefonoInternacional,
  type DatosSitio,
} from '@/lib/seo/schemas'
import type { Ajuste, Contacto } from '@/payload-types'

const BASE = 'https://tresd.example'

// Estado como el del seed: teléfono y localidad confirmados; WhatsApp, email y calle sin confirmar.
const contacto = {
  id: 1,
  telefono: { valor: '299 595-8060', confirmado: true },
  whatsapp: { valor: '5492995958060', confirmado: false },
  email: { valor: 'contacto@ejemplo.com', confirmado: false },
  direccion: { valor: 'Pellegrini y Maitén 1367', confirmado: false },
  localidad: { valor: 'Plottier', confirmado: true },
  provincia: { valor: 'Neuquén', confirmado: true },
  codigoPostal: { valor: '', confirmado: false },
  mapsUrl: { valor: '', confirmado: false },
  coordenadas: { lat: -38.95, lng: -68.23, confirmado: false },
  zonaTrabajo: [
    { localidad: 'Neuquén', provincia: 'neuquen' },
    { localidad: 'Cipolletti', provincia: 'rio-negro' },
  ],
  redes: [{ red: 'instagram', url: 'https://www.instagram.com/tresdamoblamientos/' }],
} as Contacto

const sitio: DatosSitio = {
  base: BASE,
  nombre: 'TRES D Amoblamientos',
  descripcion: 'Diseñamos, fabricamos e instalamos muebles a medida.',
  logo: { url: '/api/media/file/logo-tres-d.png', alt: 'TRES D', width: 922, height: 180 },
  contacto,
}

describe('schemas', () => {
  it('nunca publica un dato sin confirmar', () => {
    const json = JSON.stringify([schemaOrganizacion(sitio), schemaNegocioLocal(sitio)])
    expect(json).not.toContain('ejemplo.com')
    expect(json).not.toContain('Pellegrini')
    expect(json).not.toContain('5492995958060')
    expect(json).not.toContain('-38.95')
  })

  it('Organization: nombre, url, logo absoluto, redes y teléfono confirmado', () => {
    const org = schemaOrganizacion(sitio)
    expect(org).toMatchObject({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${BASE}/#organizacion`,
      url: `${BASE}/`,
      logo: { '@type': 'ImageObject', url: `${BASE}/api/media/file/logo-tres-d.png` },
      sameAs: ['https://www.instagram.com/tresdamoblamientos/'],
      contactPoint: { '@type': 'ContactPoint', telephone: '+54 299 595-8060' },
    })
  })

  it('negocio local: dirección con localidad y provincia, zona de trabajo y vínculo a la organización', () => {
    const negocio = schemaNegocioLocal(sitio)
    expect(negocio['@type']).toBe('HomeAndConstructionBusiness')
    expect(negocio.address).toEqual({
      '@type': 'PostalAddress',
      addressLocality: 'Plottier',
      addressRegion: 'Neuquén',
      addressCountry: 'AR',
    })
    expect(negocio.areaServed).toEqual([
      {
        '@type': 'City',
        name: 'Neuquén',
        containedInPlace: { '@type': 'State', name: 'Neuquén' },
      },
      {
        '@type': 'City',
        name: 'Cipolletti',
        containedInPlace: { '@type': 'State', name: 'Río Negro' },
      },
    ])
    expect(negocio.parentOrganization).toEqual({ '@id': `${BASE}/#organizacion` })
    expect(negocio.geo).toBeUndefined()
  })

  it('con la calle y las coordenadas confirmadas, las incluye', () => {
    const confirmado = {
      ...contacto,
      direccion: { valor: 'Calle 123', confirmado: true },
      coordenadas: { lat: -38.95, lng: -68.23, confirmado: true },
    } as Contacto
    const negocio = schemaNegocioLocal({ ...sitio, contacto: confirmado })
    expect(negocio.address).toMatchObject({ streetAddress: 'Calle 123' })
    expect(negocio.geo).toEqual({ '@type': 'GeoCoordinates', latitude: -38.95, longitude: -68.23 })
  })

  it('WebSite y migas con URLs absolutas', () => {
    expect(schemaSitioWeb(sitio)).toMatchObject({ '@type': 'WebSite', inLanguage: 'es-AR' })
    expect(
      schemaMigas(BASE, [
        { nombre: 'Inicio', ruta: '/' },
        { nombre: 'Muebles a medida', ruta: '/muebles-a-medida' },
      ]),
    ).toEqual({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${BASE}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Muebles a medida',
          item: `${BASE}/muebles-a-medida`,
        },
      ],
    })
  })

  it('teléfono internacional', () => {
    expect(telefonoInternacional('299 595-8060')).toBe('+54 299 595-8060')
    expect(telefonoInternacional('+54 9 299 595-8060')).toBe('+54 9 299 595-8060')
  })
})

describe('recortar', () => {
  it('corta en una palabra entera y agrega …', () => {
    expect(recortar('Medición sin costo, render antes de fabricar', 30)).toBe(
      'Medición sin costo, render…',
    )
    expect(recortar('Corto', 30)).toBe('Corto')
  })
})

describe('sitemap', () => {
  const doc = {
    slug: 'cocinas',
    updatedAt: '2026-09-25T10:00:00.000Z',
    _status: 'published' as const,
  }

  it('deja afuera borradores, ejemplos y páginas ocultas a buscadores', () => {
    expect(entraAlSitemap(doc)).toBe(true)
    expect(entraAlSitemap({ ...doc, _status: 'draft' })).toBe(false)
    expect(entraAlSitemap({ ...doc, esPlaceholder: true })).toBe(false)
    expect(entraAlSitemap({ ...doc, meta: { noIndexar: true } })).toBe(false)
    expect(entraAlSitemap({ ...doc, slug: null })).toBe(false)
  })

  it('arma URLs absolutas con la ruta pública de cada colección', () => {
    const mapa = armarSitemap(BASE, [{ ruta: '/', prioridad: 1, modificada: doc.updatedAt }], {
      tipologias: [doc, { ...doc, slug: 'placares', esPlaceholder: true }],
      paginas: [{ ...doc, slug: 'politica-de-privacidad', meta: { noIndexar: true } }],
    })
    expect(mapa.map((e) => e.url)).toEqual([`${BASE}/`, `${BASE}/muebles-a-medida/cocinas`])
    expect(mapa[0]?.lastModified).toEqual(new Date(doc.updatedAt))
  })
})

// buildMetadata lee Ajustes y el entorno: se reemplazan por valores fijos.
const ajustes = {
  nombreSitio: 'TRES D Amoblamientos',
  seoPorDefecto: {
    plantillaTitulo: '%s · TRES D Amoblamientos',
    descripcion: 'Descripción por defecto del sitio.',
    imagenOG: {
      id: 9,
      url: '/api/media/file/hero.png',
      alt: 'Imagen de ejemplo',
      width: 1600,
      height: 900,
      esPlaceholder: true,
    },
  },
  flags: { mostrarAvisosPlaceholder: false },
} as unknown as Ajuste
let indexable = true

vi.mock('@/lib/queries/globales', () => ({ getAjustes: async () => ajustes }))
vi.mock('@/lib/seo/sitio', async (original) => {
  const real = await original<typeof import('@/lib/seo/sitio')>()
  return {
    ...real,
    urlAbsoluta: (ruta: string) => real.absolutizar(BASE, ruta),
    urlDelSitio: () => BASE,
    sitioIndexable: () => indexable,
  }
})

describe('robots.txt', () => {
  it('en producción permite todo salvo el panel, la API y lo interno, y declara el sitemap', async () => {
    indexable = true
    const { default: robots } = await import('@/app/robots')
    expect(robots()).toEqual({
      rules: {
        userAgent: '*',
        allow: ['/', '/api/media/file/'],
        disallow: ['/admin', '/api/', '/dev/'],
      },
      sitemap: `${BASE}/sitemap.xml`,
      host: BASE,
    })
    indexable = false
    expect(robots()).toEqual({ rules: { userAgent: '*', disallow: '/' } })
  })
})

describe('buildMetadata', () => {
  beforeEach(() => {
    indexable = true
  })

  it('aplica la plantilla, canonical absoluto e indexa en producción', async () => {
    const { buildMetadata } = await import('@/lib/seo/metadata')
    const m = await buildMetadata({
      ruta: '/muebles-a-medida/cocinas/',
      titulo: 'Cocinas a medida',
    })
    expect(m.title).toEqual({ absolute: 'Cocinas a medida · TRES D Amoblamientos' })
    expect(m.alternates?.canonical).toBe(`${BASE}/muebles-a-medida/cocinas`)
    expect(m.robots).toEqual({ index: true, follow: true })
    expect(m.description).toBe('Descripción por defecto del sitio.')
  })

  it('el campo meta del CMS tiene prioridad; el home usa su título sin plantilla', async () => {
    const { buildMetadata } = await import('@/lib/seo/metadata')
    const m = await buildMetadata({
      ruta: '/',
      tituloAbsoluto: true,
      titulo: 'No se usa',
      meta: { title: 'TRES D · Muebles a medida', description: 'Del CMS.' },
    })
    expect(m.title).toEqual({ absolute: 'TRES D · Muebles a medida' })
    expect(m.description).toBe('Del CMS.')
  })

  it('una imagen de ejemplo no sale a redes con los avisos apagados: usa la generada', async () => {
    const { buildMetadata } = await import('@/lib/seo/metadata')
    const m = await buildMetadata({ ruta: '/contacto', titulo: 'Contacto' })
    const imagen = (m.openGraph?.images as { url: string }[])[0]
    expect(imagen?.url).toBe(`${BASE}/og?titulo=Contacto`)
  })

  it('noindex por página (se siguen los links) y total fuera de producción', async () => {
    const { buildMetadata } = await import('@/lib/seo/metadata')
    expect((await buildMetadata({ ruta: '/x', meta: { noIndexar: true } })).robots).toEqual({
      index: false,
      follow: true,
    })
    indexable = false
    expect((await buildMetadata({ ruta: '/x' })).robots).toEqual({ index: false, follow: false })
  })
})
