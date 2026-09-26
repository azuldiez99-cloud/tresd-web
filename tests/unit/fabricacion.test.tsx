import { act, cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { Fabricacion } from '@/components/sections/Fabricacion'
import { IndiceCapacidades } from '@/components/sections/Fabricacion/IndiceCapacidades.client'
import type { Bloque, ContextoSeccion } from '@/components/sections/types'
import type { Media } from '@/payload-types'

vi.mock('next/navigation', () => ({ usePathname: () => '/' }))

type Aviso = (entradas: Partial<IntersectionObserverEntry>[]) => void
let avisar: Aviso = () => undefined

beforeEach(() => {
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(cb: Aviso) {
        avisar = cb
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )
  // jsdom no implementa matchMedia ni la reproducción de video (el video del taller es ambiental).
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.resolve())
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => undefined)
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }))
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
  ({
    id,
    url: `/api/media/file/${id}.png`,
    alt: `Taller ${id}`,
    width: 1500,
    height: 1000,
  }) as Media

const bloque: Bloque<'fabricacion'> = {
  blockType: 'fabricacion',
  tema: 'nogal',
  titular: 'Lo que ves instalado, primero se fabrica en nuestro taller.',
  texto: 'Cortamos y armamos.',
  capacidades: [
    { id: 'a', nombre: 'Corte', frase: 'En seccionadora.', imagen: imagen(1) },
    { id: 'b', nombre: 'CNC', frase: 'Mecanizado.', imagen: imagen(2) },
    { id: 'c', nombre: 'Armado', frase: null, imagen: imagen(3) },
  ],
  cta: { label: 'Conocé el taller', accion: 'link', link: { tipo: 'ruta', ruta: '/fabricacion' } },
}

const contexto: ContextoSeccion = {
  mostrarAvisos: false,
  whatsapp: null,
  avisoIlustrativas: 'Imágenes ilustrativas.',
  contacto: null,
}

describe('Fabricacion', () => {
  it('cada capacidad tiene su foto (con alt), su nombre sobre la cota y la frase', () => {
    const { container } = render(<Fabricacion bloque={bloque} contexto={contexto} />)
    const desktop = container.querySelector('#capacidad-0')!
    expect(within(desktop as HTMLElement).getByRole('img', { name: 'Taller 1' })).toBeTruthy()
    expect(desktop.querySelector('.cota')?.textContent).toBe('Corte')
    expect(within(desktop as HTMLElement).getByText('En seccionadora.')).toBeTruthy()
    // Tira de mobile y tablet con las mismas capacidades.
    expect(container.querySelectorAll('.capacidad-tira')).toHaveLength(3)
  })

  it('una capacidad sin imagen no se muestra; sin video no hay <video>', () => {
    const { container } = render(
      <Fabricacion
        bloque={{
          ...bloque,
          capacidades: [...bloque.capacidades!, { id: 'd', nombre: 'Sin foto', imagen: 0 }],
        }}
        contexto={contexto}
      />,
    )
    expect(screen.queryByText('Sin foto')).toBeNull()
    expect(container.querySelector('video')).toBeNull()
  })

  it('el video del taller, si está cargado, va antes de las capacidades', () => {
    const video = {
      id: 9,
      url: '/api/media/file/taller.mp4',
      mimeType: 'video/mp4',
      alt: 'Taller en marcha',
      width: 1920,
      height: 1080,
    } as Media
    const { container } = render(<Fabricacion bloque={{ ...bloque, video }} contexto={contexto} />)
    const primero = container.querySelector('video')!
    const capacidad = container.querySelector('#capacidad-0')!
    expect(
      primero.compareDocumentPosition(capacidad) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  })

  it('el link al taller sale del CMS', () => {
    render(<Fabricacion bloque={bloque} contexto={contexto} />)
    expect(screen.getAllByRole('link', { name: 'Conocé el taller' })[0]!.getAttribute('href')).toBe(
      '/fabricacion',
    )
  })
})

describe('IndiceCapacidades', () => {
  it('marca la capacidad que cruza el centro de la pantalla; es una pista visual', () => {
    document.body.innerHTML = ''
    for (const i of [0, 1, 2]) {
      const li = document.createElement('li')
      li.id = `cap-${i}`
      li.dataset.indice = String(i)
      document.body.append(li)
    }
    const { container } = render(
      <IndiceCapacidades nombres={['Corte', 'CNC', 'Armado']} idBase="cap" />,
    )
    const lista = container.querySelector('ol')!
    expect(lista.getAttribute('aria-hidden')).toBe('true')
    expect(lista.querySelector('[data-activo]')?.textContent).toContain('Corte')

    act(() => avisar([{ isIntersecting: true, target: document.getElementById('cap-2')! }]))
    expect(lista.querySelector('[data-activo]')?.textContent).toContain('Armado')
  })
})
