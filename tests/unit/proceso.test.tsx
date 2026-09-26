import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { Proceso } from '@/components/sections/Proceso'
import type { Bloque, ContextoSeccion } from '@/components/sections/types'
import { CONSULTA } from '@/lib/motion/preferencias'
import { progresoFijado } from '@/lib/motion/scroll'
import type { Media } from '@/payload-types'

const imagen = (id: number) =>
  ({ id, url: `/api/media/file/${id}.png`, alt: `Paso ${id}`, width: 1200, height: 1500 }) as Media

const bloque: Bloque<'proceso'> = {
  blockType: 'proceso',
  tema: 'crema',
  titular: 'Del diseño al espacio terminado.',
  pasos: ['Nos contás', 'Diseñamos', 'Fabricamos', 'Instalamos', 'Entregamos'].map((titulo, i) => ({
    id: String(i),
    titulo,
    frase: `Frase ${i + 1}`,
    imagen: imagen(i + 1),
  })),
}

const contexto: ContextoSeccion = {
  mostrarAvisos: false,
  whatsapp: null,
  avisoIlustrativas: 'Imágenes ilustrativas.',
  contacto: null,
}

/** Qué media queries coinciden en cada prueba. */
let coinciden: string[] = []

beforeEach(() => {
  coinciden = []
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: coinciden.includes(query),
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }))
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

const estados = (container: HTMLElement) =>
  [...container.querySelectorAll<HTMLElement>('.proceso-paso')].map((li) => li.dataset.estado)
const trazos = (container: HTMLElement) =>
  [...container.querySelectorAll<HTMLElement>('.proceso-trazo')].map((t) =>
    t.style.getPropertyValue('--trazo'),
  )

/** Posición simulada: la escena (desktop) o cada paso (mobile), según la clase. */
function simularPosiciones(escena: { top: number; alto: number }, pasoTop: (i: number) => number) {
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
    this: HTMLElement,
  ) {
    if (this.classList.contains('proceso'))
      return { top: escena.top, height: escena.alto, bottom: escena.top + escena.alto } as DOMRect
    const i = [...(this.parentElement?.children ?? [])].indexOf(this)
    return { top: pasoTop(i), height: 300, bottom: pasoTop(i) + 300 } as DOMRect
  })
}

describe('progresoFijado', () => {
  it('va de 0 (el contenedor llega arriba) a 1 (su final llega abajo)', () => {
    expect(progresoFijado(100, 2000, 800)).toBe(0)
    expect(progresoFijado(0, 2000, 800)).toBe(0)
    expect(progresoFijado(-600, 2000, 800)).toBe(0.5)
    expect(progresoFijado(-1200, 2000, 800)).toBe(1)
    expect(progresoFijado(-5000, 2000, 800)).toBe(1)
  })
})

describe('Proceso', () => {
  it('numera los pasos (decorativo) y cada título es un H3', () => {
    const { container } = render(<Proceso bloque={bloque} contexto={contexto} />)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(5)
    const numeros = [...container.querySelectorAll('.proceso-numero')]
    expect(numeros.map((n) => n.textContent)).toEqual(['01', '02', '03', '04', '05'])
    expect(numeros.every((n) => n.getAttribute('aria-hidden') === 'true')).toBe(true)
    // Un tramo de línea entre cada par de pasos.
    expect(container.querySelectorAll('.proceso-trazo')).toHaveLength(4)
  })

  it('con movimiento reducido: todo visible, línea completa y sin escena fija', () => {
    coinciden = [CONSULTA.movimientoReducido]
    const { container } = render(<Proceso bloque={bloque} contexto={contexto} />)
    expect(estados(container).every((e) => e === 'hecho')).toBe(true)
    expect(trazos(container)).toEqual(['1', '1', '1', '1'])
    expect(container.querySelector('.proceso')?.hasAttribute('data-fija')).toBe(false)
  })

  it('desktop: escena fija; a mitad del recorrido la línea llegó al tercer paso', () => {
    coinciden = [CONSULTA.escenaFija]
    // innerHeight de jsdom: 768. Recorrido = 1968 − 768 = 1200; top −600 → mitad.
    simularPosiciones({ top: -600, alto: 1968 }, () => 0)
    const { container } = render(<Proceso bloque={bloque} contexto={contexto} />)
    expect(container.querySelector('.proceso')?.hasAttribute('data-fija')).toBe(true)
    expect(estados(container)).toEqual(['hecho', 'hecho', 'hecho', 'pendiente', 'pendiente'])
    expect(trazos(container)).toEqual(['1', '1', '0', '0'])
  })

  it('mobile: se completan los pasos que cruzaron el 60 % de la pantalla', () => {
    // Límite: 768 × 0,6 = 460,8. El primero ya cruzó; el segundo va por la mitad de su tramo.
    simularPosiciones({ top: 0, alto: 0 }, (i) => [100, 400, 900, 1300, 1700][i]!)
    const { container } = render(<Proceso bloque={bloque} contexto={contexto} />)
    expect(estados(container)).toEqual(['hecho', 'hecho', 'pendiente', 'pendiente', 'pendiente'])
    expect(trazos(container)[0]).toBe('1')
    expect(Number(trazos(container)[1])).toBeCloseTo(0.2, 2)
    expect(trazos(container)[2]).toBe('0')
  })

  it('sin pasos la sección no se muestra', () => {
    const { container } = render(<Proceso bloque={{ ...bloque, pasos: [] }} contexto={contexto} />)
    expect(container.querySelector('section')).toBeNull()
  })
})
