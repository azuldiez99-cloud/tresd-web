import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { Servicios } from '@/components/sections/Servicios'
import type { Bloque, ContextoSeccion } from '@/components/sections/types'
import type { Media } from '@/payload-types'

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
})

afterEach(cleanup)

const foto = (id: number): Media =>
  ({ id, url: `/api/media/file/${id}.png`, alt: `Foto ${id}`, width: 1600, height: 1000 }) as Media

const ruta = (r: string) => ({ tipo: 'ruta' as const, ruta: r })

const bloque: Bloque<'servicios'> = {
  blockType: 'servicios',
  tema: 'lino',
  titular: 'Trabajamos para cada tipo de proyecto.',
  items: [
    {
      id: 'a',
      titulo: 'Particulares',
      frase: 'Tu cocina o tu placard.',
      imagen: foto(1),
      cta: { label: 'Mirá qué fabricamos', accion: 'link', link: ruta('/muebles-a-medida') },
    },
    {
      id: 'b',
      titulo: 'Arquitectos y estudios',
      imagen: foto(2),
      cta: { label: 'Consultá tu proyecto', accion: 'presupuesto' },
    },
    {
      id: 'c',
      titulo: 'Constructoras y desarrolladoras',
      imagen: foto(3),
      cta: { label: 'Cotizá tu obra', accion: 'link', link: ruta('/constructoras') },
    },
  ],
}

const contexto: ContextoSeccion = {
  mostrarAvisos: false,
  whatsapp: null,
  avisoIlustrativas: 'Imágenes ilustrativas.',
  contacto: null,
}
const activos = (container: HTMLElement) =>
  [...container.querySelectorAll('.servicio-imagen')].map((el) => el.hasAttribute('data-activo'))

describe('Servicios', () => {
  it('lista ordenada con un H3 por tipo de cliente, dentro de la sección nombrada por su H2', () => {
    render(<Servicios bloque={bloque} contexto={contexto} />)
    const seccion = screen.getByRole('region', { name: bloque.titular })
    expect(within(seccion).getAllByRole('listitem')).toHaveLength(3)
    expect(
      within(seccion)
        .getAllByRole('heading', { level: 3 })
        .map((h) => h.textContent),
    ).toEqual(['Particulares', 'Arquitectos y estudios', 'Constructoras y desarrolladoras'])
  })

  it('cada fila es un link con el texto del CTA; presupuesto lleva el origen', () => {
    render(<Servicios bloque={bloque} contexto={contexto} />)
    expect(screen.getByRole('link', { name: 'Mirá qué fabricamos' }).getAttribute('href')).toBe(
      '/muebles-a-medida',
    )
    expect(screen.getByRole('link', { name: 'Consultá tu proyecto' }).getAttribute('href')).toBe(
      '/presupuesto?origen=%2F',
    )
  })

  it('la imagen del visor sigue al hover y al foco de teclado; arranca en el primero', () => {
    const { container } = render(<Servicios bloque={bloque} contexto={contexto} />)
    expect(activos(container)).toEqual([true, false, false])
    const filas = container.querySelectorAll('li')
    fireEvent.mouseEnter(filas[2]!)
    expect(activos(container)).toEqual([false, false, true])
    fireEvent.focus(screen.getByRole('link', { name: 'Consultá tu proyecto' }))
    expect(activos(container)).toEqual([false, true, false])
  })

  it('el visor es decorativo (las miniaturas de la lista llevan el alt)', () => {
    const { container } = render(<Servicios bloque={bloque} contexto={contexto} />)
    expect(container.querySelector('.servicio-visor')?.getAttribute('aria-hidden')).toBe('true')
    expect(screen.getAllByRole('img', { name: 'Foto 1' })).toHaveLength(1)
  })
})
