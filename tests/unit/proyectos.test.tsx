import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { GaleriaProyecto } from '@/components/paginas/proyectos/GaleriaProyecto.client'
import { Listado, type ProyectoListado } from '@/components/paginas/proyectos/Listado'
import {
  PaginaProyecto,
  RUTA_COTIZAR_OBRA,
  type TextosProyecto,
} from '@/components/paginas/proyectos/PaginaProyecto'
import { RenderBlocks } from '@/components/sections/RenderBlocks'
import type { ContextoSeccion } from '@/components/sections/types'
import {
  llevaAvisoIlustrativas,
  proyectoSiguiente,
  tipoDeFiltro,
  tituloSinCorte,
} from '@/lib/proyectos'
import { schemaProyecto } from '@/lib/seo/schemas'
import { armarSitemap, COLECCIONES_EN_SITEMAP, RUTAS_ESTATICAS } from '@/lib/seo/sitemap'
import type { Materiale, Media, Proyecto, Tipologia } from '@/payload-types'

vi.mock('next/navigation', () => ({ usePathname: () => '/proyectos/edificio' }))

beforeAll(() => {
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }))
  // jsdom no implementa <dialog>: lo mínimo para abrir y cerrar.
  HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function (this: HTMLDialogElement) {
    this.removeAttribute('open')
    this.dispatchEvent(new Event('close'))
  }
})

afterEach(cleanup)

const imagen = (id: number, tipoOrigen: Media['tipoOrigen'] = 'generada') =>
  ({
    id,
    url: `/api/media/file/${id}.png`,
    alt: `Foto ${id}`,
    width: 1600,
    height: 1067,
    tipoOrigen,
  }) as Media

const contexto: ContextoSeccion = {
  mostrarAvisos: false,
  whatsapp: 'https://wa.me/5492995958060',
  avisoIlustrativas: 'Imágenes ilustrativas. Fotos del proyecto próximamente.',
  contacto: null,
}

const textos: TextosProyecto = {
  tituloGaleria: 'Ambiente por ambiente',
  rotuloSiguiente: 'Proyecto siguiente',
  tituloCierre: '¿Tenés un proyecto parecido?',
  ctaCierre: 'Pedí tu presupuesto',
  tituloCierreObra: '¿Tenés una obra de varias unidades?',
  ctaCierreObra: 'Cotizá una obra similar',
}

const listado = (id: number, tipo: Proyecto['tipo'], extra: Partial<Proyecto> = {}) =>
  ({
    id,
    titulo: `Proyecto ${id}`,
    slug: `p-${id}`,
    tipo,
    portada: imagen(id),
    esConceptual: false,
    esPlaceholder: false,
    ...extra,
  }) as ProyectoListado

const LISTA = [
  listado(1, 'multi-unidad', { unidades: 85 }),
  listado(2, 'vivienda'),
  listado(3, 'vivienda'),
  listado(4, 'oficina'),
]

describe('lógica de proyectos', () => {
  it('tipoDeFiltro acepta solo tipos existentes', () => {
    expect(tipoDeFiltro('vivienda')).toBe('vivienda')
    expect(tipoDeFiltro(['oficina', 'x'])).toBe('oficina')
    expect(tipoDeFiltro('cualquiera')).toBeNull()
    expect(tipoDeFiltro(undefined)).toBeNull()
  })

  it('proyectoSiguiente sigue el orden y vuelve al primero; con uno solo, ninguno', () => {
    expect(proyectoSiguiente(LISTA, 'p-2')?.slug).toBe('p-3')
    expect(proyectoSiguiente(LISTA, 'p-4')?.slug).toBe('p-1')
    expect(proyectoSiguiente([LISTA[0]!], 'p-1')).toBeNull()
  })

  it('el aviso también va en un proyecto de ejemplo, aunque sus fotos digan ser reales', () => {
    const real = imagen(1, 'foto-real')
    expect(llevaAvisoIlustrativas({ esPlaceholder: true }, [real])).toBe(true)
    expect(llevaAvisoIlustrativas({ esPlaceholder: false }, [real])).toBe(false)
  })

  it('el punto medio del título nunca empieza una línea', () => {
    expect(tituloSinCorte('Edificio residencial · 85 unidades')).toBe(
      'Edificio residencial · 85 unidades',
    )
  })
})

describe('Listado de /proyectos', () => {
  const renderizar = (tipo: Proyecto['tipo'] | null) =>
    render(
      <Listado
        proyectos={LISTA}
        tipo={tipo}
        ruta="/proyectos"
        mostrarAvisos={false}
        avisoIlustrativas={contexto.avisoIlustrativas}
      />,
    )

  it('filtro con links y estado en la URL; solo los tipos con proyectos', () => {
    renderizar(null)
    const filtro = screen.getByRole('navigation', { name: 'Filtrar por tipo de proyecto' })
    const links = within(filtro).getAllByRole('link')
    expect(links.map((l) => [l.textContent, l.getAttribute('href')])).toEqual([
      ['Todos', '/proyectos'],
      ['Viviendas', '/proyectos?tipo=vivienda'],
      ['Múltiples unidades', '/proyectos?tipo=multi-unidad'],
      ['Oficinas', '/proyectos?tipo=oficina'],
    ])
    expect(links[0]!.getAttribute('aria-current')).toBe('true')
    expect(screen.getByRole('status').textContent).toBe('4 proyectos')
  })

  it('con ?tipo= muestra solo ese tipo y lo marca como actual', () => {
    renderizar('vivienda')
    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
      'Proyecto 2',
      'Proyecto 3',
    ])
    expect(screen.getByRole('link', { name: 'Viviendas' }).getAttribute('aria-current')).toBe(
      'true',
    )
    expect(screen.getByRole('status').textContent).toBe('2 proyectos')
  })
})

const caso = {
  ...listado(1, 'multi-unidad', { unidades: 85 }),
  titulo: 'Edificio residencial · 85 unidades',
  slug: 'edificio',
  alcance: 'Cocinas, vanitorys y placares',
  resumen: 'Fabricamos e instalamos el mobiliario de 85 departamentos.',
  esConceptual: true,
  galeria: [
    { id: 'a', imagen: imagen(10), ambiente: 'cocina' },
    { id: 'b', imagen: imagen(11), ambiente: 'bano', caption: 'Vanitory suspendido' },
  ],
  tipologias: [{ id: 1, nombre: 'Cocinas', slug: 'cocinas' } as Tipologia],
  materiales: [{ id: 5, nombre: 'Madera clara 01', slug: 'madera-clara-01' } as Materiale],
  contenido: [
    {
      blockType: 'textoRico',
      tema: 'lino',
      contenido: {
        root: {
          type: 'root',
          format: '',
          indent: 0,
          version: 1,
          direction: 'ltr',
          children: [
            {
              type: 'heading',
              tag: 'h2',
              version: 1,
              children: [{ type: 'text', text: 'El desafío', version: 1 }],
            },
          ],
        },
      },
    },
  ],
} as unknown as Proyecto

const migas = [
  { nombre: 'Inicio', ruta: '/' },
  { nombre: 'Proyectos', ruta: '/proyectos' },
  { nombre: caso.titulo, ruta: '/proyectos/edificio' },
]

const renderizarCaso = (p: Proyecto = caso) =>
  render(
    <PaginaProyecto
      proyecto={p}
      textos={textos}
      migas={migas}
      contexto={contexto}
      siguiente={LISTA[1]!}
    />,
  )

describe('PaginaProyecto', () => {
  it('H1 → relato → galería → siguiente → cierre, sin fondos repetidos seguidos', () => {
    const { container } = renderizarCaso()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    const h2 = screen
      .getAllByRole('heading', { level: 2 })
      .map((h) => h.textContent)
      .filter((t) => t !== `${textos.tituloGaleria} · ${caso.titulo}`) // título del visor
    expect(h2).toEqual([
      'El desafío',
      'Ambiente por ambiente',
      'Proyecto siguiente',
      '¿Tenés una obra de varias unidades?',
    ])
    const fondos = [...container.querySelectorAll('section')].map((s) =>
      s.getAttribute('data-theme'),
    )
    for (let i = 1; i < fondos.length; i++) expect(fondos[i]).not.toBe(fondos[i - 1])
  })

  it('ficha con links a las tipologías y a la placa en el catálogo', () => {
    renderizarCaso()
    expect(screen.getByRole('link', { name: 'Cocinas' }).getAttribute('href')).toBe(
      '/muebles-a-medida/cocinas',
    )
    expect(screen.getByRole('link', { name: 'Madera clara 01' }).getAttribute('href')).toBe(
      '/materiales?placa=madera-clara-01',
    )
  })

  it('imágenes ilustrativas: aviso junto a la apertura y en la galería', () => {
    renderizarCaso()
    expect(screen.getAllByText(contexto.avisoIlustrativas).length).toBeGreaterThanOrEqual(2)
  })

  it('una obra de varias unidades cierra en el formulario de /constructoras; una vivienda, en presupuesto', () => {
    renderizarCaso()
    expect(screen.getByRole('link', { name: 'Cotizá una obra similar' }).getAttribute('href')).toBe(
      RUTA_COTIZAR_OBRA,
    )
    cleanup()
    renderizarCaso({ ...caso, tipo: 'vivienda', esConceptual: false, galeria: [] })
    expect(screen.getByRole('heading', { name: '¿Tenés un proyecto parecido?' })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Pedí tu presupuesto' }).getAttribute('href')).toMatch(
      /^\/presupuesto/,
    )
  })

  it('proyecto siguiente: todo el bloque lleva a su página', () => {
    renderizarCaso()
    expect(screen.getByRole('link', { name: /^Proyecto 2/ }).getAttribute('href')).toBe(
      '/proyectos/p-2',
    )
  })
})

describe('GaleriaProyecto (visor)', () => {
  const imagenes = [
    {
      media: { url: '/a.png', alt: 'Cocina', width: 10, height: 10 },
      ambiente: 'Cocina',
      epigrafe: null,
    },
    {
      media: { url: '/b.png', alt: 'Baño', width: 10, height: 10 },
      ambiente: 'Baño',
      epigrafe: 'Vanitory',
    },
  ]

  it('abre en la imagen elegida, recorre con flechas y cierra con el botón', () => {
    const { container } = render(
      <GaleriaProyecto
        imagenes={imagenes}
        titulo="Galería"
        aviso="Ilustrativas"
        mostrarAvisos={false}
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Ampliar: Baño' }))
    const dialogo = container.querySelector('dialog')!
    expect(dialogo.hasAttribute('open')).toBe(true)
    const pie = within(dialogo)
    expect(pie.getByText('2 de 2')).toBeTruthy()
    expect(pie.getByText('Baño · Vanitory')).toBeTruthy()
    expect(pie.getByText('Ilustrativas')).toBeTruthy()
    fireEvent.keyDown(document, { key: 'ArrowRight' })
    expect(pie.getByText('1 de 2')).toBeTruthy()
    fireEvent.click(pie.getByRole('button', { name: 'Anterior' }))
    expect(pie.getByText('2 de 2')).toBeTruthy()
    fireEvent.click(pie.getByRole('button', { name: 'Cerrar' }))
    expect(dialogo.hasAttribute('open')).toBe(false)
  })
})

describe('bloques genéricos', () => {
  it('RenderBlocks muestra frase, galería y preguntas (con titular por defecto)', () => {
    render(
      <RenderBlocks
        contexto={contexto}
        bloques={[
          { blockType: 'cita', tema: 'crema', frase: 'Cada unidad, igual a la anterior.' },
          {
            blockType: 'galeria',
            tema: 'lino',
            titular: 'Detalles',
            imagenes: [imagen(1), imagen(2)],
          },
          {
            blockType: 'preguntasFrecuentes',
            tema: 'crema',
            preguntas: [{ pregunta: '¿Instalan?', respuesta: 'Sí.' }],
          },
        ]}
      />,
    )
    expect(screen.getByText('Cada unidad, igual a la anterior.').closest('blockquote')).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Detalles' })).toBeTruthy()
    expect(screen.getAllByRole('img')).toHaveLength(2)
    expect(screen.getByRole('heading', { name: 'Preguntas frecuentes' })).toBeTruthy()
  })
})

describe('SEO de proyectos', () => {
  it('CreativeWork con creador, URL absoluta y datos cargados', () => {
    expect(
      schemaProyecto('https://tresd.com.ar', {
        nombre: 'Edificio',
        ruta: '/proyectos/edificio',
        imagenes: [],
        anio: 2024,
      }),
    ).toMatchObject({
      '@type': 'CreativeWork',
      url: 'https://tresd.com.ar/proyectos/edificio',
      creator: { '@id': 'https://tresd.com.ar/#organizacion' },
      dateCreated: '2024',
    })
  })

  it('el sitemap suma /proyectos y los proyectos reales', () => {
    expect(RUTAS_ESTATICAS.map((r) => r.ruta)).toContain('/proyectos')
    expect(COLECCIONES_EN_SITEMAP).toContain('proyectos')
    const urls = armarSitemap('https://tresd.com.ar', [], {
      proyectos: [
        { slug: 'real', updatedAt: '2026-09-26' },
        { slug: 'ejemplo', updatedAt: '2026-09-26', esPlaceholder: true },
      ],
    }).map((u) => u.url)
    expect(urls).toEqual(['https://tresd.com.ar/proyectos/real'])
  })
})
