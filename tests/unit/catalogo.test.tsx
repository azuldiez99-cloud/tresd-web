import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'

import { Catalogo } from '@/components/paginas/materiales/Catalogo.client'
import { placaDeCatalogo, usosPorPlaca } from '@/components/paginas/materiales/datos'
import {
  ESTADO_INICIAL,
  filtrarPlacas,
  leerEstado,
  luminancia,
  normalizar,
  parametros,
  type PlacaCatalogo,
  queryDeEstado,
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
})

beforeEach(() => window.history.replaceState(null, '', '/materiales'))
afterEach(cleanup)

const placa = (
  id: number,
  nombre: string,
  familia: string,
  tono: PlacaCatalogo['tono'],
  extra: Partial<PlacaCatalogo> = {},
): PlacaCatalogo => ({
  id,
  slug: normalizar(nombre).replace(/\s+/g, '-'),
  nombre,
  codigo: null,
  familia: { slug: familia, nombre: familia[0]!.toUpperCase() + familia.slice(1) },
  tono,
  destacado: false,
  descripcion: null,
  datos: [],
  textura: null,
  ambiente: null,
  color: null,
  esPlaceholder: false,
  usos: [],
  ...extra,
})

const PLACAS = [
  placa(1, 'Nogal Terracota', 'maderas', 'oscuro', { color: '#5a3a28' }),
  placa(2, 'Blanco Nieve', 'lisos', 'claro', { codigo: 'BL-01', color: '#f4f2ee' }),
  placa(3, 'Roble Claro', 'maderas', 'claro', { destacado: true, color: '#d8c4a4' }),
  placa(4, 'Grafito', 'lisos', 'oscuro', { color: '#333333' }),
  placa(5, 'Lino Natural', 'texturados', 'medio', {
    color: '#bfb49f',
    textura: { url: '/api/media/file/lino.png', alt: 'Lino', width: 1200, height: 1200 },
  }),
]

describe('estado del catálogo en la URL', () => {
  it('lee listas con comas o repetidas, ignora tonos y órdenes inválidos', () => {
    const e = leerEstado(
      new URLSearchParams('familia=maderas,lisos&familia=lisos&tono=claro,azul&orden=x&q=+ro+'),
    )
    expect(e).toEqual({
      q: 'ro',
      familias: ['maderas', 'lisos'],
      tonos: ['claro'],
      orden: 'destacados',
      placa: null,
      ver: 48,
    })
    expect(leerEstado(parametros({ familia: ['maderas', 'lisos'], placa: 'roble' }))).toMatchObject(
      { familias: ['maderas', 'lisos'], placa: 'roble' },
    )
  })

  it('escribe la URL mínima y legible (ida y vuelta sin pérdida)', () => {
    expect(queryDeEstado(ESTADO_INICIAL)).toBe('')
    const e = { ...ESTADO_INICIAL, familias: ['maderas', 'lisos'], tonos: ['oscuro' as const] }
    const q = queryDeEstado(e)
    expect(q).toBe('?familia=maderas,lisos&tono=oscuro')
    expect(leerEstado(new URLSearchParams(q))).toEqual(e)
  })
})

describe('filtro y orden', () => {
  const ids = (lista: PlacaCatalogo[]) => lista.map((p) => p.id)

  it('búsqueda sin tildes ni mayúsculas, por nombre o por código', () => {
    expect(ids(filtrarPlacas(PLACAS, { ...ESTADO_INICIAL, q: 'NOGAL' }))).toEqual([1])
    expect(ids(filtrarPlacas(PLACAS, { ...ESTADO_INICIAL, q: 'bl-01' }))).toEqual([2])
    expect(normalizar('Líno Ñandú')).toBe('lino nandu')
  })

  it('familias y tonos combinables: suman dentro de la faceta, restringen entre facetas', () => {
    const e = { ...ESTADO_INICIAL, familias: ['maderas', 'lisos'], tonos: ['oscuro' as const] }
    expect(ids(filtrarPlacas(PLACAS, e))).toEqual([1, 4])
  })

  it('órdenes: destacadas primero (estable), por nombre y por tono de claro a oscuro', () => {
    expect(ids(filtrarPlacas(PLACAS, ESTADO_INICIAL))).toEqual([3, 1, 2, 4, 5])
    expect(ids(filtrarPlacas(PLACAS, { ...ESTADO_INICIAL, orden: 'nombre' }))).toEqual([
      2, 4, 5, 1, 3,
    ])
    expect(ids(filtrarPlacas(PLACAS, { ...ESTADO_INICIAL, orden: 'tono' }))).toEqual([
      2, 3, 5, 1, 4,
    ])
    expect(luminancia('#ffffff')).toBeCloseTo(1)
    expect(luminancia(null)).toBe(0.5)
  })

  it('no toca la lista original y filtra 1000 placas al instante', () => {
    const copia = [...PLACAS]
    filtrarPlacas(PLACAS, { ...ESTADO_INICIAL, orden: 'nombre' })
    expect(PLACAS).toEqual(copia)
    const muchas = Array.from({ length: 1000 }, (_, i) =>
      placa(i, `Placa ${i}`, i % 2 ? 'maderas' : 'lisos', i % 3 ? 'claro' : 'oscuro'),
    )
    const inicio = performance.now()
    for (let i = 0; i < 20; i++)
      filtrarPlacas(muchas, { ...ESTADO_INICIAL, q: 'placa 1', familias: ['maderas'] })
    expect((performance.now() - inicio) / 20).toBeLessThan(16)
  })
})

describe('placas desde el CMS', () => {
  it('ficha solo con lo cargado, usos desde las tipologías, sin blur embebido', () => {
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
        familia: { id: 1, nombre: 'Maderas', slug: 'maderas' },
        acabado: { id: 2, nombre: 'Poro' },
        formato: '1830 × 2600 mm',
        espesores: [{ mm: 18 }, { mm: 25 }],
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
      ['Acabado', 'Poro'],
      ['Formato', '1830 × 2600 mm'],
      ['Espesores', '18 · 25 mm'],
    ])
    expect(p.usos.map((u) => u.href)).toEqual([
      '/muebles-a-medida/cocinas',
      '/muebles-a-medida/placares',
    ])
    expect(p.textura?.blurDataURL).toBeUndefined()
  })
})

describe('Catalogo (componente)', () => {
  const renderizar = () =>
    render(
      <Catalogo
        placas={PLACAS}
        familias={[
          { slug: 'maderas', nombre: 'Maderas', descripcion: 'Vetas para ambientes cálidos.' },
          { slug: 'lisos', nombre: 'Lisos' },
          { slug: 'texturados', nombre: 'Texturados' },
        ]}
        whatsapp={{ numero: '5492995958060', plantilla: 'Consulta por {nombre}.' }}
        textos={{ ctaConsulta: 'Consultá por este material', rotuloUsos: 'Usala en' }}
        mostrarAvisos={false}
        ruta="/materiales"
      />,
    )
  const tarjetas = () =>
    within(screen.getByRole('list', { hidden: false }))
      .getAllByRole('link')
      .map((a) => a.textContent)

  it('filtros en fieldset con legend, casillas reales y contador anunciado', () => {
    renderizar()
    expect(screen.getByRole('group', { name: 'Familia' })).toBeTruthy()
    expect(screen.getByRole('group', { name: 'Tono' })).toBeTruthy()
    expect(screen.getByRole('status').textContent).toBe('5 placas')
  })

  it('tildar una familia filtra, escribe la URL y muestra la descripción de la familia', () => {
    renderizar()
    fireEvent.click(screen.getByRole('checkbox', { name: 'Maderas' }))
    expect(window.location.search).toBe('?familia=maderas')
    expect(screen.getByRole('status').textContent).toBe('2 placas')
    expect(screen.getByText('Vetas para ambientes cálidos.')).toBeTruthy()
    fireEvent.click(screen.getByRole('checkbox', { name: 'Oscuros' }))
    expect(window.location.search).toBe('?familia=maderas&tono=oscuro')
    expect(tarjetas()).toEqual(['Nogal Terracota, Maderas'])
  })

  it('sin resultados: mensaje y limpiar vuelve a todas', () => {
    renderizar()
    fireEvent.change(screen.getByRole('searchbox', { name: 'Buscar por nombre o código' }), {
      target: { value: 'zzz' },
    })
    expect(screen.getByText('No encontramos placas con esos filtros.')).toBeTruthy()
    fireEvent.click(screen.getAllByRole('button', { name: 'Limpiar filtros' })[0]!)
    expect(window.location.search).toBe('')
    expect(screen.getByRole('status').textContent).toBe('5 placas')
  })

  it('una placa abre la ficha con ?placa=, WhatsApp con su nombre y flechas del teclado', () => {
    renderizar()
    fireEvent.click(screen.getByRole('link', { name: /^Blanco Nieve/ }))
    expect(window.location.search).toBe('?placa=blanco-nieve')
    const dialogo = document.querySelector('dialog')!
    expect(dialogo.hasAttribute('open')).toBe(true)
    expect(within(dialogo).getByRole('heading', { name: 'Blanco Nieve' })).toBeTruthy()
    expect(
      within(dialogo)
        .getByRole('link', { name: /Consultá por este material/ })
        .getAttribute('href'),
    ).toBe(`https://wa.me/5492995958060?text=${encodeURIComponent('Consulta por Blanco Nieve.')}`)
    expect(within(dialogo).getByText('3 de 5')).toBeTruthy()
    act(() => {
      fireEvent.keyDown(document, { key: 'ArrowRight' })
    })
    expect(window.location.search).toBe('?placa=grafito')
    fireEvent.click(within(dialogo).getByRole('button', { name: 'Cerrar' }))
    expect(window.location.search).toBe('')
  })

  it('una URL con ?placa= abre la ficha al cargar (el link del home)', () => {
    window.history.replaceState(null, '', '/materiales?placa=lino-natural')
    renderizar()
    expect(document.querySelector('dialog')!.hasAttribute('open')).toBe(true)
    expect(screen.getByRole('button', { name: 'Acercar la textura' })).toBeTruthy()
  })
})
