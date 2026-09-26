import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { datosFicha, ProyectoDestacado } from '@/components/sections/ProyectoDestacado'
import type { Bloque, ContextoSeccion } from '@/components/sections/types'
import { llevaAvisoIlustrativas } from '@/lib/proyectos'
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
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }))
})

afterEach(cleanup)

const imagen = (id: number, tipoOrigen: Media['tipoOrigen'] = 'generada') =>
  ({
    id,
    url: `/api/media/file/${id}.png`,
    alt: `Obra ${id}`,
    width: 1600,
    height: 1067,
    tipoOrigen,
  }) as Media

const proyecto = {
  id: 1,
  titulo: 'Edificio residencial · 85 unidades',
  slug: 'edificio-85-departamentos',
  tipo: 'multi-unidad',
  unidades: 85,
  alcance: 'Cocinas, vanitorys y placares',
  cliente: 'Constructora X',
  clienteAutorizado: false,
  esConceptual: true,
  portada: imagen(1),
  galeria: [{ imagen: imagen(2), ambiente: 'cocina' }],
} as Proyecto

const bloque: Bloque<'proyectoDestacado'> = {
  blockType: 'proyectoDestacado',
  tema: 'carbon',
  proyecto,
  titular: 'Un proyecto. 85 departamentos. Un mismo estándar.',
  bajada: 'Fabricados en serie.',
  imagenesSeleccionadas: [imagen(10), imagen(11), imagen(12), imagen(13), imagen(14)],
  ctaPrimario: {
    label: 'Mirá el caso completo',
    accion: 'link',
    variante: 'secundario',
    link: { tipo: 'ruta', ruta: '/proyectos/edificio-85-departamentos' },
  },
  ctaSecundario: {
    label: 'Cotizá una obra similar',
    accion: 'link',
    link: { tipo: 'ruta', ruta: '/constructoras#cotizar' },
  },
}

const contexto: ContextoSeccion = {
  mostrarAvisos: false,
  whatsapp: null,
  avisoIlustrativas: 'Imágenes ilustrativas. Fotos del proyecto próximamente.',
  contacto: null,
}

describe('llevaAvisoIlustrativas', () => {
  it('va si el proyecto es conceptual o si alguna imagen no es una foto real', () => {
    const real = imagen(1, 'foto-real')
    expect(llevaAvisoIlustrativas({ esConceptual: true }, [real])).toBe(true)
    expect(llevaAvisoIlustrativas({ esConceptual: false }, [real, imagen(2, 'render')])).toBe(true)
    expect(llevaAvisoIlustrativas({ esConceptual: false }, [real, imagen(3, 'stock')])).toBe(true)
    expect(llevaAvisoIlustrativas({ esConceptual: false }, [real, 7])).toBe(false)
  })
})

describe('ProyectoDestacado', () => {
  it('ficha con lo cargado; el cliente solo si autorizó que se lo nombre', () => {
    expect(datosFicha(proyecto)).toEqual([
      ['Tipo', 'Múltiples unidades'],
      ['Unidades', '85'],
      ['Alcance', 'Cocinas, vanitorys y placares'],
    ])
    expect(datosFicha({ ...proyecto, clienteAutorizado: true }).at(-1)).toEqual([
      'Cliente',
      'Constructora X',
    ])
  })

  it('apertura + mosaico con las imágenes elegidas y el aviso siempre, aun con avisos apagados', () => {
    const { container } = render(<ProyectoDestacado bloque={bloque} contexto={contexto} />)
    expect(screen.getByRole('img', { name: 'Obra 10' })).toBeTruthy()
    expect(container.querySelectorAll('ul > li')).toHaveLength(4)
    expect(screen.getByText(contexto.avisoIlustrativas).closest('figure')).toBeTruthy()
    expect(screen.queryByText('Ejemplo')).toBeNull()
  })

  it('con fotos reales y el proyecto no conceptual, sin aviso', () => {
    const reales = [20, 21, 22, 23].map((id) => imagen(id, 'foto-real'))
    render(
      <ProyectoDestacado
        bloque={{
          ...bloque,
          proyecto: { ...proyecto, esConceptual: false },
          imagenesSeleccionadas: reales,
        }}
        contexto={contexto}
      />,
    )
    expect(screen.queryByText(contexto.avisoIlustrativas)).toBeNull()
  })

  it('sin imágenes elegidas usa la portada y la galería del proyecto', () => {
    render(
      <ProyectoDestacado bloque={{ ...bloque, imagenesSeleccionadas: [] }} contexto={contexto} />,
    )
    expect(screen.getByRole('img', { name: 'Obra 1' })).toBeTruthy()
    expect(screen.getByRole('img', { name: 'Obra 2' })).toBeTruthy()
  })

  it('los dos CTA salen del CMS; sin proyecto no hay sección', () => {
    const { container, rerender } = render(
      <ProyectoDestacado bloque={bloque} contexto={contexto} />,
    )
    expect(screen.getByRole('link', { name: 'Mirá el caso completo' }).getAttribute('href')).toBe(
      '/proyectos/edificio-85-departamentos',
    )
    expect(screen.getByRole('link', { name: 'Cotizá una obra similar' }).getAttribute('href')).toBe(
      '/constructoras#cotizar',
    )
    rerender(<ProyectoDestacado bloque={{ ...bloque, proyecto: 1 }} contexto={contexto} />)
    expect(container.querySelector('section')).toBeNull()
  })
})
