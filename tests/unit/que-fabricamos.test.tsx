import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { QueFabricamos } from '@/components/sections/QueFabricamos'
import type { Bloque, ContextoSeccion } from '@/components/sections/types'
import type { Media, Tipologia } from '@/payload-types'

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

const NOMBRES = ['Cocinas', 'Placares', 'Baños y vanitorys', 'Dormitorios', 'Living']
const tipologias = NOMBRES.map(
  (nombre, i) =>
    ({
      id: i + 1,
      nombre,
      slug: nombre.toLowerCase().split(' ')[0],
      imagenPortada: imagen(i),
    }) as Tipologia,
)

const bloque: Bloque<'queFabricamos'> = {
  blockType: 'queFabricamos',
  tema: 'crema',
  titular: 'Qué fabricamos',
  tipologias,
  variante: 'mosaico',
  tarjetaObras: {
    titulo: 'Obras de múltiples unidades',
    imagen: imagen(9),
    cta: {
      label: 'Cotizá tu obra',
      accion: 'link',
      link: { tipo: 'ruta', ruta: '/constructoras' },
    },
  },
  cta: {
    label: 'Mirá qué fabricamos',
    accion: 'link',
    variante: 'secundario',
    link: { tipo: 'ruta', ruta: '/muebles-a-medida' },
  },
}

const contexto: ContextoSeccion = {
  mostrarAvisos: false,
  whatsapp: null,
  avisoIlustrativas: 'Imágenes ilustrativas.',
  contacto: null,
}

describe('QueFabricamos', () => {
  it('cada tipología es un link a su página, con el nombre como texto', () => {
    render(<QueFabricamos bloque={bloque} contexto={contexto} />)
    const cocinas = screen.getByRole('link', { name: /^Cocinas/ })
    expect(cocinas.getAttribute('href')).toBe('/muebles-a-medida/cocinas')
    expect(within(screen.getAllByRole('list')[0]!).getAllByRole('listitem')).toHaveLength(5)
  })

  it('la foto dentro del link es decorativa (el nombre dice adónde lleva)', () => {
    render(<QueFabricamos bloque={bloque} contexto={contexto} />)
    expect(screen.queryByRole('img', { name: 'Foto 0' })).toBeNull()
    expect(screen.getByRole('link', { name: /^Cocinas/ }).querySelector('img')?.alt).toBe('')
  })

  it('mosaico con tamaños distintos: la primera más ancha que la segunda', () => {
    const { container } = render(<QueFabricamos bloque={bloque} contexto={contexto} />)
    const clases = [...container.querySelectorAll('ul > li')].map((li) => li.className)
    expect(clases[0]).toContain('lg:col-span-7')
    expect(clases[1]).toContain('lg:col-span-5')
    expect(clases[2]).toContain('lg:col-span-4')
    // Mobile: imagen completa y pares, alternados.
    expect(clases.map((c) => (c.includes('col-span-2') ? 'completa' : 'par'))).toEqual([
      'completa',
      'par',
      'par',
      'completa',
      'par',
    ])
  })

  it('cierra con "Obras de múltiples unidades" hacia /constructoras; sin título no se muestra', () => {
    render(<QueFabricamos bloque={bloque} contexto={contexto} />)
    expect(
      screen.getByRole('heading', { level: 3, name: 'Obras de múltiples unidades' }),
    ).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Cotizá tu obra' }).getAttribute('href')).toBe(
      '/constructoras',
    )
    cleanup()
    render(
      <QueFabricamos
        bloque={{ ...bloque, tarjetaObras: { ...bloque.tarjetaObras, titulo: '' } }}
        contexto={contexto}
      />,
    )
    expect(screen.queryByText('Obras de múltiples unidades')).toBeNull()
  })

  it('variante tira: carril horizontal enfocable', () => {
    render(<QueFabricamos bloque={{ ...bloque, variante: 'tira' }} contexto={contexto} />)
    expect(screen.getByRole('list', { name: 'Qué fabricamos' }).getAttribute('tabindex')).toBe('0')
  })
})
