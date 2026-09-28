import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { MuestrarioSection, type PlacaMuestrario } from '@/components/sections/Muestrario'
import type { Bloque, ContextoSeccion } from '@/components/sections/types'
import { placaDeLaUrl } from '@/lib/catalogo'
import {
  acercar,
  completarPlantilla,
  copiasNecesarias,
  decenaInferior,
  envolver,
  repartirEnDosFilas,
  resolverFila,
  resumirCatalogo,
  type ChipMuestra,
} from '@/lib/muestrario'
import type { Media } from '@/payload-types'

vi.mock('@/lib/queries/materiales', () => ({ getPlacasMuestrario: vi.fn() }))
vi.mock('next/navigation', () => ({ usePathname: () => '/' }))

beforeAll(() => {
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )
  // jsdom no implementa matchMedia: sin movimiento, la vista queda como carril (lo que se prueba acá).
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: true,
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }))
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )
})

afterEach(cleanup)

const chip = (id: number): ChipMuestra => ({
  id,
  slug: `p-${id}`,
  modelo: `P${id}`,
  codigo: null,
  linea: null,
  href: `/materiales?placa=p-${id}`,
  textura: { url: `/t${id}.jpg`, alt: '' },
  color: null,
})

describe('muestrario: datos', () => {
  const mapa = new Map([1, 2, 3].map((i) => [i, chip(i)]))

  it('respeta el orden del CMS y saltea placas inexistentes o sin foto', () => {
    const fila = resolverFila([3, 99, { id: 1 }, null, 2], mapa)
    expect(fila.map((c) => c.id)).toEqual([3, 1, 2])
    expect(resolverFila(undefined, mapa)).toEqual([])
  })

  it('sin filas cargadas, alterna las placas entre las dos filas', () => {
    const [a, b] = repartirEnDosFilas([1, 2, 3, 4, 5].map(chip))
    expect(a.map((c) => c.id)).toEqual([1, 3, 5])
    expect(b.map((c) => c.id)).toEqual([2, 4])
  })

  it('cuenta diseños, líneas y RH; la decena redondea hacia abajo', () => {
    const r = resumirCatalogo([
      { linea: 'Imperial', resistenteHumedad: true },
      { linea: 'Imperial', resistenteHumedad: false },
      { linea: 'Lisos', resistenteHumedad: true },
      { linea: null, resistenteHumedad: false },
    ])
    expect(r).toEqual({ total: 4, decena: 0, lineas: 2, rh: 2 })
    expect(decenaInferior(57)).toBe(50)
    expect(decenaInferior(60)).toBe(60)
  })

  it('completa las plantillas y deja las claves desconocidas', () => {
    expect(completarPlantilla('Más de {decena} diseños · {x}', { decena: 50 })).toBe(
      'Más de 50 diseños · {x}',
    )
  })

  it('el link acepta el id del catálogo Faplac además del slug', () => {
    const params = (v: string) => ({ get: () => v })
    expect(placaDeLaUrl(params('imperial_bordeaux'))).toBe('imperial-bordeaux')
    expect(placaDeLaUrl(params('imperial-bordeaux'))).toBe('imperial-bordeaux')
  })
})

describe('muestrario: movimiento', () => {
  it('la velocidad sube con rampa, sin depender de la tasa de refresco', () => {
    const a60 = Array.from({ length: 36 }).reduce<number>((v) => acercar(v, 20, 1000 / 60), 0)
    const a120 = Array.from({ length: 72 }).reduce<number>((v) => acercar(v, 20, 1000 / 120), 0)
    expect(acercar(0, 20, 16)).toBeLessThan(3) // sin arranque brusco
    expect(a60).toBeGreaterThan(19) // a los 600 ms, prácticamente en crucero
    expect(Math.abs(a60 - a120)).toBeLessThan(0.05)
    expect(acercar(19.995, 20, 16)).toBe(20)
  })

  it('envuelve la posición en un período sin saltos', () => {
    const W = 100
    for (const x of [-100, -150, -199.5, -200, -50, 0, 30, -350])
      expect(envolver(x, W)).toBeGreaterThan(-200)
    expect(envolver(-100, W)).toBe(-100)
    expect(envolver(-200, W)).toBe(-100)
    expect(envolver(-99, W)).toBe(-199)
    expect(envolver(-201, W)).toBe(-101)
  })

  it('suma copias si una copia no cubre la fila', () => {
    expect(copiasNecesarias(4800, 1440)).toBe(3)
    expect(copiasNecesarias(500, 1440)).toBe(5)
    expect(copiasNecesarias(10, 1440)).toBe(8) // tope
  })
})

const textura = (id: number) =>
  ({ id, url: `/api/media/file/t${id}.jpg`, alt: 'x', width: 400, height: 500 }) as Media

const placa = (id: number, extra: Partial<PlacaMuestrario> = {}): PlacaMuestrario => ({
  id,
  nombre: `Modelo ${id}`,
  slug: `linea-modelo-${id}`,
  codigo: `${200 + id}`,
  linea: { id: 1, nombre: 'Imperial', slug: 'imperial' } as PlacaMuestrario['linea'],
  resistenteHumedad: id % 2 === 0,
  imagenTextura: textura(id),
  ...extra,
})

const placas = [
  ...Array.from({ length: 12 }, (_, i) => placa(i + 1)),
  // Publicada sin foto: cuenta en los números, no aparece en las filas.
  placa(13, { imagenTextura: null }),
]

const bloque: Bloque<'muestrario'> = {
  blockType: 'muestrario',
  tema: 'lino',
  eyebrow: 'Materiales',
  titular: 'Más de {decena} diseños para tu mueble',
  texto: 'Maderas, piedras, textiles y lisos de Faplac.',
  fila1: [3, 1, 13, 99],
  fila2: [2, 4],
  datos: '{total} diseños · {lineas} líneas · {rh} resistentes a la humedad',
  cta: {
    label: 'Explorá los materiales',
    accion: 'link',
    variante: 'primario',
    link: { tipo: 'ruta', ruta: '/materiales' },
  },
}

const contexto: ContextoSeccion = {
  mostrarAvisos: false,
  whatsapp: null,
  avisoIlustrativas: '',
  contacto: null,
}

describe('MuestrarioSection', () => {
  it('titular y datos con los números del catálogo publicado', () => {
    render(<MuestrarioSection bloque={bloque} contexto={contexto} placas={placas} />)
    expect(screen.getByRole('heading', { level: 2 })?.textContent).toContain('Más de 10 diseños para tu mueble')
    expect(screen.getByText('13 diseños · 1 líneas · 6 resistentes a la humedad')).toBeTruthy()
    expect(screen.getByText('Materiales')).toBeTruthy()
  })

  it('cada fila en el orden del CMS; solo la copia real es navegable con el teclado', () => {
    render(<MuestrarioSection bloque={bloque} contexto={contexto} placas={placas} />)
    const fila1 = screen.getByRole('list', { name: 'Muestras de placas, fila 1' })
    const links = within(fila1).getAllByRole('link')
    expect(links.map((l) => l.getAttribute('aria-label'))).toEqual([
      'Ver placa Modelo 3, línea Imperial',
      'Ver placa Modelo 1, línea Imperial',
    ])
    expect(links[0]?.getAttribute('href')).toBe('/materiales?placa=linea-modelo-3')
    expect(links[0]?.getAttribute('tabindex')).toBeNull()
    // Las copias del loop no se anuncian ni entran en el orden de tabulación.
    const copias = document.querySelectorAll('[data-copia]')
    expect(copias.length).toBe(4)
    for (const c of copias) {
      expect(c?.getAttribute('aria-hidden')).toBe('true')
      for (const a of c.querySelectorAll('a')) expect(a?.getAttribute('tabindex')).toBe('-1')
    }
  })

  it('rótulo de la muestra: código · modelo, y la línea para el hover', () => {
    render(<MuestrarioSection bloque={bloque} contexto={contexto} placas={placas} />)
    const link = screen.getByRole('link', { name: 'Ver placa Modelo 3, línea Imperial' })
    expect(link.querySelector('.muestra-chip-rotulo')?.textContent).toContain('203 · Modelo 3')
    expect(link.querySelector('.muestra-chip-linea')?.textContent).toContain('Línea Imperial')
    expect(link.querySelector('img')?.getAttribute('alt')).toBe('Modelo 3')
    expect(link.querySelector('img')?.getAttribute('loading')).toBe('lazy')
  })

  it('sin filas cargadas reparte las placas con foto; sin placas no se muestra', () => {
    const { container, rerender } = render(
      <MuestrarioSection
        bloque={{ ...bloque, fila1: [], fila2: [] }}
        contexto={contexto}
        placas={placas}
      />,
    )
    const reales = container.querySelectorAll('ul:not([data-copia]) a')
    expect(reales).toHaveLength(12)
    rerender(<MuestrarioSection bloque={bloque} contexto={contexto} placas={[]} />)
    expect(container.querySelector('section')).toBeNull()
  })

  it('botón al catálogo con flecha', () => {
    render(<MuestrarioSection bloque={bloque} contexto={contexto} placas={placas} />)
    const cta = screen.getByRole('link', { name: /Explorá los materiales/ })
    expect(cta?.getAttribute('href')).toBe('/materiales')
    expect(cta.querySelector('.btn-arrow')).toBeTruthy()
  })
})
