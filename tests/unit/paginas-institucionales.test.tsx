import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { RenderBlocks } from '@/components/sections/RenderBlocks'
import type { BloqueHome, ContextoSeccion } from '@/components/sections/types'
import { type DatosContacto, nombreProvincia, zonaPorProvincia } from '@/lib/contacto'
import type { Contacto } from '@/payload-types'
import { richText } from '@/seed/helpers'

vi.mock('next/navigation', () => ({ usePathname: () => '/nosotros' }))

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
})

afterEach(cleanup)

const ZONA = [
  { localidad: 'Plottier', provincia: 'neuquen' },
  { localidad: 'Cipolletti', provincia: 'rio-negro' },
  { localidad: 'Zapala', provincia: 'neuquen' },
] as Contacto['zonaTrabajo']

const contacto = {
  localidades: zonaPorProvincia(ZONA),
  localidadTaller: 'Plottier',
} as DatosContacto

const contexto: ContextoSeccion = {
  mostrarAvisos: false,
  whatsapp: null,
  avisoIlustrativas: 'Imágenes ilustrativas.',
  contacto,
}

describe('zona de trabajo', () => {
  it('agrupa por provincia en el orden cargado, con el nombre legible', () => {
    expect(zonaPorProvincia(ZONA)).toEqual([
      { provincia: 'Neuquén', localidades: ['Plottier', 'Zapala'] },
      { provincia: 'Río Negro', localidades: ['Cipolletti'] },
    ])
    expect(nombreProvincia('otra')).toBe('otra')
  })

  it('la sección lista las localidades del global, marca el taller y lleva a contacto', () => {
    render(
      <RenderBlocks
        contexto={contexto}
        bloques={[
          {
            blockType: 'zonaTrabajo',
            tema: 'crema',
            titular: 'Dónde trabajamos',
            cta: {
              label: 'Ver datos de contacto',
              accion: 'link',
              link: { tipo: 'ruta', ruta: '/contacto' },
            },
          } as BloqueHome,
        ]}
      />,
    )
    const neuquen = screen.getByRole('heading', { name: 'Neuquén' }).nextElementSibling!
    expect(within(neuquen as HTMLElement).getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByText('Plottier').textContent).toBe('PlottierTaller')
    expect(screen.getByRole('link', { name: 'Ver datos de contacto' }).getAttribute('href')).toBe(
      '/contacto',
    )
  })

  it('sin localidades cargadas, la sección no se muestra', () => {
    const { container } = render(
      <RenderBlocks
        contexto={{ ...contexto, contacto: { ...contacto, localidades: [] } }}
        bloques={[{ blockType: 'zonaTrabajo', tema: 'crema', titular: 'Zona' } as BloqueHome]}
      />,
    )
    expect(container.querySelector('section')).toBeNull()
  })
})

describe('texto del seed con links internos', () => {
  it('"[texto](/ruta)" se vuelve un link de Lexical que el sitio muestra como link', () => {
    const data = richText(['Mirá [nuestros proyectos](/proyectos) y [el taller](/fabricacion).'])
    const nodos = data.root.children[0]!.children
    expect(nodos.map((n) => n.type)).toEqual(['text', 'link', 'text', 'link', 'text'])
    render(
      <RenderBlocks
        contexto={contexto}
        bloques={[{ blockType: 'textoRico', tema: 'crema', contenido: data } as BloqueHome]}
      />,
    )
    expect(screen.getByRole('link', { name: 'nuestros proyectos' }).getAttribute('href')).toBe(
      '/proyectos',
    )
    expect(screen.getByRole('link', { name: 'el taller' }).getAttribute('href')).toBe(
      '/fabricacion',
    )
  })
})
