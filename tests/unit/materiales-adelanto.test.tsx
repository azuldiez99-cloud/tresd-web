import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import {
  MaterialesAdelanto,
  MAXIMO_MUESTRAS,
  VistaMaterialesAdelanto,
} from '@/components/sections/MaterialesAdelanto'
import type { Bloque, ContextoSeccion } from '@/components/sections/types'
import type { Materiale as Placa, Media } from '@/payload-types'

const destacadas = vi.hoisted(() => vi.fn())
vi.mock('@/lib/queries/materiales', () => ({ getPlacasDestacadas: destacadas }))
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

const textura = (id: number) =>
  ({
    id,
    url: `/api/media/file/t${id}.jpg`,
    alt: `Textura ${id}`,
    width: 1200,
    height: 1200,
  }) as Media

const placa = (id: number, extra: Partial<Placa> = {}): Placa =>
  ({
    id,
    nombre: `Placa ${id}`,
    slug: `placa-${id}`,
    familia: { id: 1, nombre: 'Maderas', slug: 'maderas' },
    tono: 'claro',
    acabado: { id: 1, nombre: 'Poro' },
    imagenTextura: textura(id),
    colorReferencia: '#d9c3a0',
    esPlaceholder: true,
    ...extra,
  }) as Placa

const placas = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => placa(i))

const bloque: Bloque<'materialesAdelanto'> = {
  blockType: 'materialesAdelanto',
  tema: 'lino',
  titular: 'Placas para elegir con nosotros.',
  texto: 'Tenemos muestras.',
  seleccion: 'destacados',
  cta: {
    label: 'Explorá los materiales',
    accion: 'link',
    variante: 'secundario',
    link: { tipo: 'ruta', ruta: '/materiales' },
  },
}

const contexto: ContextoSeccion = {
  mostrarAvisos: false,
  whatsapp: null,
  avisoIlustrativas: 'Imágenes ilustrativas.',
  contacto: null,
}

const ficha = (container: HTMLElement) => container.querySelector<HTMLElement>('.muestra-ficha')!

describe('MaterialesAdelanto', () => {
  it('cada muestra es un link a la placa en el catálogo, con nombre y familia; la textura es decorativa', () => {
    render(<VistaMaterialesAdelanto bloque={bloque} contexto={contexto} placas={placas} />)
    const muestra = screen.getByRole('link', { name: /^Placa 1, Maderas$/ })
    expect(muestra.getAttribute('href')).toBe('/materiales?placa=placa-1')
    expect(muestra.querySelector('img')?.alt).toBe('')
    expect(screen.getByRole('link', { name: 'Explorá los materiales' }).getAttribute('href')).toBe(
      '/materiales',
    )
  })

  it('la ficha muestra solo los datos cargados; el formato además se dibuja como cota', () => {
    const { container, rerender } = render(
      <VistaMaterialesAdelanto bloque={bloque} contexto={contexto} placas={placas} />,
    )
    const datos = within(ficha(container))
    expect(datos.getByText('Placa 1')).toBeTruthy()
    expect(datos.getByText('Familia').nextElementSibling?.textContent).toBe('Maderas')
    expect(datos.getByText('Tono').nextElementSibling?.textContent).toBe('Claro')
    expect(datos.queryByText('Formato')).toBeNull()
    expect(container.querySelector('.cota')).toBeNull()

    const conFormato = [placa(1, { formato: '1830 × 2600 mm', espesores: [{ mm: 18 }] }), ...placas]
    rerender(<VistaMaterialesAdelanto bloque={bloque} contexto={contexto} placas={conFormato} />)
    expect(container.querySelector('.cota')?.textContent).toBe('1830 × 2600 mm')
    expect(within(ficha(container)).getByText('18 mm')).toBeTruthy()
  })

  it('el foco (o el hover) en una muestra cambia la ficha; las texturas grandes se montan al pedirlas', () => {
    const { container } = render(
      <VistaMaterialesAdelanto bloque={bloque} contexto={contexto} placas={placas} />,
    )
    const capas = () => container.querySelectorAll('.muestra-capa')
    expect(capas()).toHaveLength(1)

    fireEvent.focus(screen.getByRole('link', { name: /^Placa 3, Maderas$/ }))
    expect(within(ficha(container)).getByText('Placa 3')).toBeTruthy()
    expect(within(ficha(container)).getByText('03 / 08')).toBeTruthy()
    expect(capas()).toHaveLength(2)
    expect(container.querySelector('.muestra-capa[data-activo]')).toBe(capas()[1])

    fireEvent.mouseEnter(screen.getByRole('link', { name: /^Placa 1, Maderas$/ }).closest('li')!)
    expect(within(ficha(container)).getByText('Placa 1')).toBeTruthy()
    expect(capas()).toHaveLength(2)
  })

  it(`como mucho ${MAXIMO_MUESTRAS} muestras; sin placas la sección no se muestra`, () => {
    const muchas = Array.from({ length: 15 }, (_, i) => placa(i + 1))
    const { container, rerender } = render(
      <VistaMaterialesAdelanto bloque={bloque} contexto={contexto} placas={muchas} />,
    )
    expect(container.querySelectorAll('.muestrario > li')).toHaveLength(MAXIMO_MUESTRAS)
    rerender(<VistaMaterialesAdelanto bloque={bloque} contexto={contexto} placas={[]} />)
    expect(container.querySelector('section')).toBeNull()
  })

  it('marca "Ejemplo" una vez sobre el muestrario si hay placas de ejemplo y los avisos están activos', () => {
    render(
      <VistaMaterialesAdelanto
        bloque={bloque}
        contexto={{ ...contexto, mostrarAvisos: true }}
        placas={placas}
      />,
    )
    expect(screen.getAllByText('Ejemplo')).toHaveLength(1)
  })

  it('usa las destacadas del catálogo o las elegidas a mano, sin consultar', async () => {
    destacadas.mockResolvedValue(placas)
    const vista = await MaterialesAdelanto({ bloque, contexto })
    expect(destacadas).toHaveBeenCalledWith(MAXIMO_MUESTRAS)
    expect(vista.props.placas).toBe(placas)

    destacadas.mockClear()
    const aMano = await MaterialesAdelanto({
      bloque: { ...bloque, seleccion: 'manual', materiales: [placa(9), 10, placa(11)] },
      contexto,
    })
    expect(destacadas).not.toHaveBeenCalled()
    expect(aMano.props.placas.map((p: Placa) => p.id)).toEqual([9, 11])
  })
})
