import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { QuienesSomos } from '@/components/sections/QuienesSomos'
import type { Bloque, ContextoSeccion } from '@/components/sections/types'
import type { Media } from '@/payload-types'

vi.mock('next/navigation', () => ({ usePathname: () => '/' }))

beforeAll(() => {
  // Reveal usa IntersectionObserver (jsdom no lo trae): alcanza con que no falle.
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

const foto = (id: number, alt: string): Media =>
  ({
    id,
    url: `/api/media/file/${id}.png`,
    alt,
    width: 1600,
    height: 1067,
    mimeType: 'image/png',
    esPlaceholder: true,
  }) as Media

const bloque: Bloque<'quienesSomos'> = {
  blockType: 'quienesSomos',
  tema: 'crema',
  idAncla: 'quienes-somos',
  eyebrow: 'Quiénes somos',
  titular: 'Un taller que se hace cargo de tu proyecto.',
  texto: 'Somos un taller de Plottier.',
  imagenes: [foto(1, 'Armado en el taller'), foto(2, 'Detalle de canto')],
  puntos: [
    { id: 'a', titulo: 'Taller propio', frase: 'Seccionadora y CNC.' },
    { id: 'b', titulo: 'Medición sin costo' },
    { id: 'c', titulo: 'Instalación propia', frase: 'Nuestro equipo.' },
  ],
  cta: {
    label: 'Conocé TRES D',
    accion: 'link',
    variante: 'secundario',
    link: { tipo: 'ruta', ruta: '/nosotros' },
  },
}

const contexto: ContextoSeccion = {
  mostrarAvisos: false,
  whatsapp: null,
  avisoIlustrativas: 'Imágenes ilustrativas.',
  contacto: null,
}

describe('QuienesSomos', () => {
  it('sección con ancla, nombrada por su H2', () => {
    const { container } = render(<QuienesSomos bloque={bloque} contexto={contexto} />)
    expect(container.querySelector('section')?.id).toBe('quienes-somos')
    expect(screen.getByRole('region', { name: bloque.titular })).toBeTruthy()
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(bloque.titular)
  })

  it('puntos en una lista ordenada, con H3 y sin íconos', () => {
    render(<QuienesSomos bloque={bloque} contexto={contexto} />)
    const items = within(screen.getByRole('list')).getAllByRole('listitem')
    expect(items).toHaveLength(3)
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Taller propio',
      'Medición sin costo',
      'Instalación propia',
    ])
    expect(items[0]?.querySelector('svg')).toBeNull()
  })

  it('fotos principal y detalle con su alt; sin tercera no se reserva el lugar', () => {
    const { container } = render(<QuienesSomos bloque={bloque} contexto={contexto} />)
    expect(screen.getByRole('img', { name: 'Armado en el taller' })).toBeTruthy()
    expect(screen.getByRole('img', { name: 'Detalle de canto' })).toBeTruthy()
    expect(container.querySelector('.qs-tercera')).toBeNull()
  })

  it('link de exploración a /nosotros (secundario, no compite con el CTA del hero)', () => {
    render(<QuienesSomos bloque={bloque} contexto={contexto} />)
    const link = screen.getByRole('link', { name: 'Conocé TRES D' })
    expect(link.getAttribute('href')).toBe('/nosotros')
    expect(link.className).toContain('btn-secondary')
  })

  it('la marca "Ejemplo" solo con los avisos activos', () => {
    render(<QuienesSomos bloque={bloque} contexto={contexto} />)
    expect(screen.queryByText('Ejemplo')).toBeNull()
    cleanup()
    render(<QuienesSomos bloque={bloque} contexto={{ ...contexto, mostrarAvisos: true }} />)
    expect(screen.getAllByText('Ejemplo')).toHaveLength(2)
  })
})
