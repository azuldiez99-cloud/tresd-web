import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { Experiencia } from '@/components/sections/Experiencia'
import type { Bloque, ContextoSeccion } from '@/components/sections/types'
import { datosProyecto } from '@/lib/proyectos'
import type { Media, Proyecto } from '@/payload-types'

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

const portada = { id: 1, url: '/api/media/file/p.png', alt: 'Portada', width: 1600, height: 900 }

const proyecto = (id: number, datos: Partial<Proyecto>): Proyecto =>
  ({
    id,
    titulo: `Proyecto ${id}`,
    slug: `proyecto-${id}`,
    tipo: 'vivienda',
    portada: portada as Media,
    esConceptual: false,
    esPlaceholder: false,
    ...datos,
  }) as Proyecto

const bloque: Bloque<'experiencia'> = {
  blockType: 'experiencia',
  tema: 'carbon',
  titular: 'Proyectos entregados.',
  texto: 'Cada mueble sale de nuestro taller.',
  proyectos: [
    proyecto(1, {
      titulo: 'Edificio residencial · 85 unidades',
      slug: 'edificio-85-departamentos',
      tipo: 'multi-unidad',
      unidades: 85,
      esConceptual: true,
    }),
    proyecto(2, { esPlaceholder: true }),
    proyecto(3, {}),
  ],
  cifras: [{ id: 'c', valor: '85', descripcion: 'departamentos equipados en un solo edificio' }],
  cta: {
    label: 'Mirá los proyectos',
    accion: 'link',
    variante: 'secundario',
    link: { tipo: 'ruta', ruta: '/proyectos' },
  },
}

const contexto: ContextoSeccion = {
  mostrarAvisos: false,
  whatsapp: null,
  avisoIlustrativas: 'Imágenes ilustrativas. Fotos del proyecto próximamente.',
  contacto: null,
}

describe('datosProyecto', () => {
  it('tipo y unidades, solo lo cargado', () => {
    expect(datosProyecto({ tipo: 'multi-unidad', unidades: 85 })).toBe(
      'Múltiples unidades · 85 unidades',
    )
    expect(datosProyecto({ tipo: 'oficina', unidades: null })).toBe('Oficina')
  })
})

describe('Experiencia', () => {
  it('tira de proyectos enfocable y nombrada; cada uno enlaza a su página', () => {
    render(<Experiencia bloque={bloque} contexto={contexto} />)
    const tira = screen.getByRole('list', { name: bloque.titular })
    expect(tira.getAttribute('tabindex')).toBe('0')
    expect(within(tira).getAllByRole('listitem')).toHaveLength(3)
    expect(
      screen.getByRole('link', { name: 'Edificio residencial · 85 unidades' }).getAttribute('href'),
    ).toBe('/proyectos/edificio-85-departamentos')
  })

  it('el proyecto de múltiples unidades va más ancho', () => {
    const { container } = render(<Experiencia bloque={bloque} contexto={contexto} />)
    const anchos = [...container.querySelectorAll('.proyecto')].map((li) =>
      li.hasAttribute('data-ancho'),
    )
    expect(anchos).toEqual([true, false, false])
  })

  it('el aviso de imágenes ilustrativas sale siempre en los conceptuales y los de ejemplo, aun con avisos apagados', () => {
    render(<Experiencia bloque={bloque} contexto={contexto} />)
    expect(screen.getAllByText(contexto.avisoIlustrativas)).toHaveLength(2)
    expect(screen.queryByText('Ejemplo')).toBeNull()
  })

  it('la marca "Ejemplo" solo en los de ejemplo y con los avisos activos', () => {
    render(<Experiencia bloque={bloque} contexto={{ ...contexto, mostrarAvisos: true }} />)
    expect(screen.getAllByText('Ejemplo')).toHaveLength(1)
  })

  it('cifras como lista de definiciones; sin cifras cargadas no se muestra nada', () => {
    const { container } = render(<Experiencia bloque={bloque} contexto={contexto} />)
    expect(container.querySelector('dd')?.textContent).toBe('85')
    cleanup()
    const sinCifras = render(<Experiencia bloque={{ ...bloque, cifras: [] }} contexto={contexto} />)
    expect(sinCifras.container.querySelector('dl')).toBeNull()
  })
})
