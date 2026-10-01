import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'

import { CatalogoLineas } from '@/components/paginas/materiales/CatalogoLineas.client'
import { placaDeCatalogo, usosPorPlaca } from '@/components/paginas/materiales/datos'
import { TexturaAccordion } from '@/components/paginas/materiales/TexturaAccordion.client'
import {
  agruparPorLinea,
  type LineaCatalogo,
  type PlacaCatalogo,
  placaDeLaUrl,
  urlDePlaca,
} from '@/lib/catalogo'
import type { Materiale } from '@/payload-types'

// La URL es el estado: el mock de useSearchParams lee la URL real de jsdom, que el componente
// cambia con history.pushState/replaceState (Next hace lo mismo en el navegador).
const { suscriptores } = vi.hoisted(() => ({ suscriptores: new Set<() => void>() }))
vi.mock('next/navigation', async () => {
  const { useSyncExternalStore } = await import('react')
  return {
    useSearchParams: () =>
      new URLSearchParams(
        useSyncExternalStore(
          (cb) => {
            suscriptores.add(cb)
            return () => suscriptores.delete(cb)
          },
          () => window.location.search,
        ),
      ),
    usePathname: () => '/materiales',
  }
})

beforeAll(() => {
  for (const metodo of ['pushState', 'replaceState'] as const) {
    const original = window.history[metodo].bind(window.history)
    window.history[metodo] = (...args: Parameters<History['pushState']>) => {
      original(...args)
      suscriptores.forEach((cb) => cb())
    }
  }
  HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function (this: HTMLDialogElement) {
    this.removeAttribute('open')
    this.dispatchEvent(new Event('close'))
  }
  window.IntersectionObserver = class {
    observe() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver
})

beforeEach(() => window.history.replaceState(null, '', '/materiales'))
afterEach(cleanup)

const IMPERIAL = { slug: 'imperial', nombre: 'Imperial' }
const LISOS = { slug: 'lisos', nombre: 'Lisos' }

const placa = (
  id: number,
  nombre: string,
  linea: { slug: string; nombre: string } | null,
  extra: Partial<PlacaCatalogo> = {},
): PlacaCatalogo => ({
  id,
  slug: nombre.toLowerCase().replace(/\s+/g, '-'),
  nombre,
  codigo: null,
  familia: null,
  linea,
  acabado: 'Nature',
  rh: false,
  tono: 'medio',
  destacado: false,
  descripcion: null,
  estilos: [],
  datos: [],
  textura: { url: `/api/media/file/${id}.jpg`, alt: nombre, width: 400, height: 200 },
  ambiente: null,
  color: null,
  esPlaceholder: false,
  usos: [],
  combinaciones: [],
  ...extra,
})

const PLACAS = [
  placa(1, 'Bordeaux', IMPERIAL, {
    descripcion: 'Un bordó profundo con veta marcada.',
    combinaciones: ['castano', 'no-publicada'],
  }),
  placa(2, 'Castano', IMPERIAL, { acabado: 'Bark', rh: true }),
  placa(3, 'Travertino', IMPERIAL, { acabado: 'Stucco' }),
  placa(4, 'Blanco', LISOS, { textura: null }),
  placa(5, 'Suelta', null),
]

describe('catálogo por línea', () => {
  it('una sección por línea en el orden de /admin; sin placas o sin línea, no aparece', () => {
    const lineas = agruparPorLinea(
      [LISOS, { slug: 'vacia', nombre: 'Vacía' }, { ...IMPERIAL, bajada: 'Lanzamiento 2026.' }],
      PLACAS,
    )
    expect(lineas.map((l) => [l.nombre, l.placas.map((p) => p.nombre)])).toEqual([
      ['Lisos', ['Blanco']],
      ['Imperial', ['Bordeaux', 'Castano', 'Travertino']],
    ])
    expect(lineas[1]!.bajada).toBe('Lanzamiento 2026.')
  })

  it('la placa abierta vive en ?placa=', () => {
    expect(placaDeLaUrl(new URLSearchParams('placa=imperial-castano'))).toBe('imperial-castano')
    expect(placaDeLaUrl(new URLSearchParams('placa=%20'))).toBeNull()
    expect(urlDePlaca('/materiales', 'imperial-castano')).toBe('/materiales?placa=imperial-castano')
    expect(urlDePlaca('/materiales', null)).toBe('/materiales')
  })
})

describe('placas desde el CMS', () => {
  it('ficha solo con lo cargado, línea, RH y estilos; usos desde las tipologías; sin blur', () => {
    const usos = usosPorPlaca([
      { nombre: 'Cocinas', slug: 'cocinas', materialesSugeridos: [7, { id: 9 }] },
      { nombre: 'Placares', slug: 'placares', materialesSugeridos: [7] },
    ])
    const p = placaDeCatalogo(
      {
        id: 7,
        nombre: 'Roble',
        slug: 'roble',
        tono: 'claro',
        familia: { id: 1, nombre: 'Maderados', slug: 'maderados' },
        linea: { id: 4, nombre: 'Nórdica', slug: 'nordica' },
        acabado: { id: 2, nombre: 'Nórdico' },
        formato: '1830 × 2600 mm',
        espesores: [{ mm: 18 }, { mm: 25 }],
        resistenteHumedad: true,
        estilos: ['Nórdico', 'Minimalista'],
        combinaciones: [{ id: 8, slug: 'lisos-blanco' }],
        imagenTextura: {
          id: 3,
          url: '/api/media/file/r.png',
          alt: 'Roble',
          blurDataURL: 'data:x',
        },
      } as unknown as Materiale,
      usos,
    )
    expect(p.datos).toEqual([
      ['Tono', 'Claro'],
      ['Acabado', 'Nórdico'],
      ['Formato', '1830 × 2600 mm'],
      ['Espesores', '18 · 25 mm'],
      ['Línea', 'Nórdica'],
      ['Resistente a la humedad', 'También en tablero RH'],
      ['Estilos recomendados', 'Nórdico, Minimalista'],
    ])
    expect(p.linea).toEqual({ nombre: 'Nórdica', slug: 'nordica' })
    expect(p).toMatchObject({ acabado: 'Nórdico', rh: true, combinaciones: ['lisos-blanco'] })
    expect(p.usos.map((u) => u.href)).toEqual([
      '/muebles-a-medida/cocinas',
      '/muebles-a-medida/placares',
    ])
    expect(p.textura?.blurDataURL).toBeUndefined()
  })
})

describe('TexturaAccordion', () => {
  const imperial = PLACAS.slice(0, 3)
  const renderizar = (onAbrir = vi.fn()) => {
    render(<TexturaAccordion placas={imperial} etiqueta="Línea Imperial" onAbrir={onAbrir} />)
    return { onAbrir, paneles: () => screen.getAllByRole('button') }
  }

  it('el primero abierto; un solo punto de tab; nombre y detalle para lectores de pantalla', () => {
    const { paneles } = renderizar()
    expect(screen.getByRole('list', { name: 'Línea Imperial' })).toBeTruthy()
    expect(paneles().map((b) => b.getAttribute('aria-expanded'))).toEqual([
      'true',
      'false',
      'false',
    ])
    expect(paneles().map((b) => b.tabIndex)).toEqual([0, -1, -1])
    const castano = screen.getByRole('button', { name: 'Castano' })
    expect(castano.getAttribute('aria-describedby')).toBe('castano-detalle')
    expect(document.getElementById('castano-detalle')!.textContent).toContain(
      'También en tablero resistente a la humedad',
    )
  })

  it('flechas, Inicio y Fin mueven el foco y abren el panel', () => {
    const { paneles } = renderizar()
    paneles()[0]!.focus()
    fireEvent.keyDown(paneles()[0]!, { key: 'ArrowRight' })
    expect(document.activeElement).toBe(paneles()[1])
    expect(paneles()[1]!.getAttribute('aria-expanded')).toBe('true')
    fireEvent.keyDown(paneles()[1]!, { key: 'End' })
    expect(document.activeElement).toBe(paneles()[2])
    fireEvent.keyDown(paneles()[2]!, { key: 'Home' })
    expect(document.activeElement).toBe(paneles()[0])
    expect(paneles().map((b) => b.tabIndex)).toEqual([0, -1, -1])
  })

  it('acordeón: el mouse abre el panel y un clic en el abierto pide la ficha', () => {
    const { paneles, onAbrir } = renderizar()
    fireEvent.pointerEnter(paneles()[2]!, { pointerType: 'mouse' })
    expect(paneles()[2]!.getAttribute('aria-expanded')).toBe('true')
    fireEvent.click(paneles()[2]!)
    expect(onAbrir).toHaveBeenCalledWith('travertino')
  })

  it('acordeón: un toque en uno cerrado primero lo abre', () => {
    const { paneles, onAbrir } = renderizar()
    fireEvent.click(paneles()[1]!)
    expect(onAbrir).not.toHaveBeenCalled()
    expect(paneles()[1]!.getAttribute('aria-expanded')).toBe('true')
  })

  it('toque que enfoca el botón antes del clic (Android): abre el panel, no la ficha; el segundo, la ficha', () => {
    const { paneles, onAbrir } = renderizar()
    const castano = paneles()[1]!
    fireEvent.pointerDown(castano, { pointerType: 'touch' })
    act(() => castano.focus())
    expect(castano.getAttribute('aria-expanded')).toBe('false')
    fireEvent.click(castano)
    expect(onAbrir).not.toHaveBeenCalled()
    expect(castano.getAttribute('aria-expanded')).toBe('true')
    fireEvent.pointerDown(castano, { pointerType: 'touch' })
    fireEvent.click(castano)
    expect(onAbrir).toHaveBeenCalledWith('castano')
  })
})

describe('CatalogoLineas', () => {
  const LINEAS: LineaCatalogo[] = agruparPorLinea([IMPERIAL, LISOS], PLACAS)
  const renderizar = () =>
    render(
      <CatalogoLineas
        lineas={LINEAS}
        whatsapp={{
          numero: '5492995958060',
          plantilla: 'Hola, quiero consultar por la placa {nombre} – Línea {linea}',
        }}
        textos={{
          ctaConsulta: 'Consultar por esta placa',
          rotuloUsos: 'Usala en',
          rotuloCombinaciones: 'Combina con',
        }}
        mostrarAvisos={false}
        ruta="/materiales"
      />,
    )

  it('una sección por línea con su h2 y la navegación lateral con un punto por línea', () => {
    renderizar()
    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
      'Imperial',
      'Lisos',
    ])
    const nav = screen.getByRole('navigation', { name: 'Líneas del catálogo' })
    expect(
      within(nav)
        .getAllByRole('link')
        .map((a) => a.getAttribute('href')),
    ).toEqual(['#linea-imperial', '#linea-lisos'])
  })

  it('el panel abierto abre la ficha con ?placa= y WhatsApp con el nombre y la línea', () => {
    renderizar()
    fireEvent.click(screen.getByRole('button', { name: 'Bordeaux' }))
    expect(window.location.search).toBe('?placa=bordeaux')
    const dialogo = document.querySelector('dialog')!
    expect(dialogo.hasAttribute('open')).toBe(true)
    expect(within(dialogo).getByText('Línea Imperial')).toBeTruthy()
    expect(
      within(dialogo)
        .getByRole('link', { name: /Consultar por esta placa/ })
        .getAttribute('href'),
    ).toBe(
      `https://wa.me/5492995958060?text=${encodeURIComponent('Hola, quiero consultar por la placa Bordeaux – Línea Imperial')}`,
    )
  })

  it('"Combina con": chips de las placas publicadas que abren la elegida', () => {
    window.history.replaceState(null, '', '/materiales?placa=bordeaux')
    renderizar()
    const dialogo = document.querySelector('dialog')!
    const lista = within(dialogo).getByRole('list', { name: 'Combina con' })
    expect(
      within(lista)
        .getAllByRole('link')
        .map((a) => a.textContent),
    ).toEqual(['Castano'])
    fireEvent.click(within(lista).getByRole('link', { name: 'Castano' }))
    expect(window.location.search).toBe('?placa=castano')
    expect(within(dialogo).getByRole('heading', { name: 'Castano' })).toBeTruthy()
  })

  it('sin textura: "Imagen próximamente" en la franja y en la ficha', () => {
    window.history.replaceState(null, '', '/materiales?placa=blanco')
    renderizar()
    expect(screen.getAllByText('Imagen próximamente')).toHaveLength(2)
  })
})
