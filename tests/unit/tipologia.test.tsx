import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { hrefPresupuesto } from '@/components/layout/BotonCta.client'
import {
  PaginaTipologia,
  RUTA_PROCESO,
  type TextosPlantilla,
} from '@/components/paginas/tipologia/PaginaTipologia'
import type { ContextoSeccion } from '@/components/sections/types'
import { whatsappDeTipologia } from '@/lib/contacto'
import { resolverCta } from '@/lib/links'
import { schemaLista, schemaPreguntas, schemaServicio } from '@/lib/seo/schemas'
import type { Contacto, Materiale, Media, Proyecto, Tipologia } from '@/payload-types'

vi.mock('next/navigation', () => ({ usePathname: () => '/muebles-a-medida/cocinas' }))

beforeAll(() => {
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    },
  )
})

afterEach(cleanup)

const imagen = (id: number) =>
  ({ id, url: `/api/media/file/${id}.png`, alt: `Foto ${id}`, width: 1600, height: 1067 }) as Media

const textos: TextosPlantilla = {
  tituloGaleria: 'Qué resolvemos',
  tituloMateriales: 'Placas que funcionan acá',
  linkMateriales: 'Explorá los materiales',
  tituloProceso: 'Cómo trabajamos',
  linkProceso: 'Mirá el proceso completo',
  tituloProyectos: 'Proyectos',
  tituloPreguntas: 'Preguntas frecuentes',
  tituloAfines: 'También fabricamos',
  tituloGuias: 'Para leer antes de decidir',
  tituloCierre: '¿Lo hacemos?',
}

const placa = {
  id: 1,
  nombre: 'Madera clara 01',
  slug: 'madera-clara-01',
  familia: { id: 1, nombre: 'Maderas' },
  tono: 'claro',
  imagenTextura: imagen(50),
} as Materiale

const proyecto = {
  id: 7,
  titulo: 'Edificio residencial',
  slug: 'edificio',
  tipo: 'multi-unidad',
  unidades: 85,
  portada: imagen(60),
  esConceptual: true,
} as Proyecto

const afin = (id: number, nombre: string, slug: string) =>
  ({ id, nombre, slug, imagenPortada: imagen(id) }) as Tipologia

const cocinas = {
  id: 1,
  nombre: 'Cocinas',
  slug: 'cocinas',
  titular: 'Cocinas a medida',
  resumen: 'Bajo mesadas y alacenas.',
  imagenPortada: imagen(1),
  galeria: [imagen(2), imagen(3), imagen(4)],
  materialesSugeridos: [placa],
  proyectosRelacionados: [proyecto],
  tipologiasAfines: [afin(20, 'Baños y vanitorys', 'banos'), afin(21, 'Placares', 'placares')],
  preguntasFrecuentes: [
    { id: 'a', pregunta: '¿La medición tiene costo?', respuesta: 'No.' },
    { id: 'b', pregunta: '¿Quién instala?', respuesta: 'Nuestro equipo.' },
  ],
  cta: { label: 'Cotizá tu cocina', accion: 'presupuesto' },
} as Tipologia

const WA = 'https://wa.me/5492995958060?text=cocinas'

const contexto: ContextoSeccion = {
  mostrarAvisos: false,
  whatsapp: WA,
  avisoIlustrativas: 'Imágenes ilustrativas.',
  contacto: null,
  parametrosPresupuesto: { tipologia: 'cocinas' },
}

const migas = [
  { nombre: 'Inicio', ruta: '/' },
  { nombre: 'Muebles a medida', ruta: '/muebles-a-medida' },
  { nombre: 'Cocinas', ruta: '/muebles-a-medida/cocinas' },
]

const pasos = [{ titulo: 'Diseñamos' }, { titulo: 'Fabricamos' }, { titulo: 'Instalamos' }]

const renderizar = (t: Tipologia = cocinas) =>
  render(
    <PaginaTipologia
      tipologia={t}
      textos={textos}
      pasos={pasos}
      migas={migas}
      contexto={contexto}
    />,
  )

const fondos = (container: HTMLElement) =>
  [...container.querySelectorAll('section')].map((s) => s.getAttribute('data-theme'))

describe('PaginaTipologia', () => {
  it('un solo H1 con la búsqueda natural y migas con la página actual marcada', () => {
    renderizar()
    expect(screen.getAllByRole('heading', { level: 1 }).map((h) => h.textContent)).toEqual([
      'Cocinas a medida',
    ])
    const nav = screen.getByRole('navigation', { name: 'Ubicación en el sitio' })
    expect(within(nav).getByRole('link', { name: 'Muebles a medida' }).getAttribute('href')).toBe(
      '/muebles-a-medida',
    )
    expect(within(nav).getByText('Cocinas').getAttribute('aria-current')).toBe('page')
  })

  it('las secciones de docs/06 §5 en orden, con fondos que nunca se repiten seguidos', () => {
    const { container } = renderizar()
    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
      'Qué resolvemos',
      'Placas que funcionan acá',
      'Cómo trabajamos',
      'Proyectos',
      'Preguntas frecuentes',
      'También fabricamos',
      '¿Lo hacemos?',
    ])
    const f = fondos(container)
    expect(f.at(-1)).toBe('cobre')
    for (let i = 1; i < f.length; i++) expect(f[i]).not.toBe(f[i - 1])
  })

  it('CTA contextual con la tipología precargada y WhatsApp con su mensaje', () => {
    renderizar()
    const ctas = screen.getAllByRole('link', { name: 'Cotizá tu cocina' })
    expect(ctas).toHaveLength(2) // encabezado y llamado final
    for (const c of ctas)
      expect(c.getAttribute('href')).toBe(
        '/presupuesto?tipologia=cocinas&origen=%2Fmuebles-a-medida%2Fcocinas',
      )
    expect(screen.getAllByRole('link', { name: /WhatsApp/ })[0]!.getAttribute('href')).toBe(WA)
  })

  it('proceso resumido con link al completo, FAQ en <details> y 2 afines', () => {
    const { container } = renderizar()
    expect(
      screen.getByRole('link', { name: /Mirá el proceso completo/ }).getAttribute('href'),
    ).toBe(RUTA_PROCESO)
    expect(container.querySelectorAll('details.pregunta')).toHaveLength(2)
    expect(screen.getByRole('link', { name: /^Placares/ }).getAttribute('href')).toBe(
      '/muebles-a-medida/placares',
    )
  })

  it('sin proyectos, placas ni preguntas no quedan secciones vacías ni fondos repetidos', () => {
    const { container } = renderizar({
      ...cocinas,
      materialesSugeridos: [],
      proyectosRelacionados: [],
      preguntasFrecuentes: [],
    })
    expect(screen.queryByRole('heading', { name: 'Proyectos' })).toBeNull()
    expect(screen.queryByRole('heading', { name: 'Preguntas frecuentes' })).toBeNull()
    const f = fondos(container)
    for (let i = 1; i < f.length; i++) expect(f[i]).not.toBe(f[i - 1])
  })
})

describe('links de la tipología', () => {
  it('hrefPresupuesto suma el origen a los parámetros que ya trae', () => {
    expect(hrefPresupuesto('/presupuesto', '/')).toBe('/presupuesto?origen=%2F')
    expect(hrefPresupuesto('/presupuesto?tipologia=banos', '/x')).toBe(
      '/presupuesto?tipologia=banos&origen=%2Fx',
    )
  })

  it('resolverCta precarga los parámetros solo en la acción presupuesto', () => {
    const p = { tipologia: 'cocinas' }
    expect(resolverCta({ label: 'A', accion: 'presupuesto' }, null, p)?.href).toBe(
      '/presupuesto?tipologia=cocinas',
    )
    expect(
      resolverCta({ label: 'B', accion: 'link', link: { tipo: 'ruta', ruta: '/x' } }, null, p)
        ?.href,
    ).toBe('/x')
  })

  it('whatsappDeTipologia: mensaje propio o plantilla con {tipologia}; sin número publicable, nada', () => {
    const contacto = {
      whatsapp: { valor: '5492995958060', confirmado: true },
      mensajesWhatsApp: { tipologia: 'Hola, quiero consultar por {tipologia} a medida.' },
    } as Contacto
    const esperado = encodeURIComponent('Hola, quiero consultar por cocinas a medida.')
    expect(whatsappDeTipologia(contacto, false, { nombre: 'Cocinas' })).toBe(
      `https://wa.me/5492995958060?text=${esperado}`,
    )
    expect(
      whatsappDeTipologia(contacto, false, { nombre: 'Cocinas', mensajeWhatsApp: 'Mi mensaje' }),
    ).toBe('https://wa.me/5492995958060?text=Mi%20mensaje')
    const sinConfirmar = { ...contacto, whatsapp: { valor: '5492995958060', confirmado: false } }
    expect(whatsappDeTipologia(sinConfirmar, false, { nombre: 'Cocinas' })).toBeNull()
  })
})

describe('schemas de las páginas de tipología', () => {
  const contacto = {
    zonaTrabajo: [{ localidad: 'Plottier', provincia: 'neuquen' }],
  } as unknown as Contacto

  it('Service con proveedor, URL absoluta y zona', () => {
    const s = schemaServicio(
      { base: 'https://tresd.com.ar', contacto },
      { nombre: 'Cocinas a medida', ruta: '/muebles-a-medida/cocinas' },
    )
    expect(s).toMatchObject({
      '@type': 'Service',
      name: 'Cocinas a medida',
      url: 'https://tresd.com.ar/muebles-a-medida/cocinas',
      provider: { '@id': 'https://tresd.com.ar/#organizacion' },
      areaServed: [{ '@type': 'City', name: 'Plottier' }],
    })
  })

  it('FAQPage e ItemList', () => {
    expect(schemaPreguntas([{ pregunta: '¿A?', respuesta: 'B' }])).toMatchObject({
      '@type': 'FAQPage',
      mainEntity: [{ name: '¿A?', acceptedAnswer: { text: 'B' } }],
    })
    expect(
      schemaLista('https://tresd.com.ar', [
        { nombre: 'Cocinas', ruta: '/muebles-a-medida/cocinas' },
      ]),
    ).toMatchObject({
      itemListElement: [{ position: 1, url: 'https://tresd.com.ar/muebles-a-medida/cocinas' }],
    })
  })
})
