import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Hero } from '@/components/sections/Hero'
import { RenderBlocks } from '@/components/sections/RenderBlocks'
import type { Bloque, BloqueHome, ContextoSeccion } from '@/components/sections/types'
import type { Media } from '@/payload-types'

vi.mock('next/navigation', () => ({ usePathname: () => '/' }))

afterEach(cleanup)

const foto = {
  id: 1,
  url: '/api/media/file/hero.png',
  alt: 'Cocina a medida terminada',
  width: 1920,
  height: 1080,
  mimeType: 'image/png',
  esPlaceholder: true,
} as Media

const bloque: Bloque<'hero'> = {
  blockType: 'hero',
  id: 'hero-1',
  tema: 'crema',
  titular: 'Diseñamos, fabricamos e instalamos muebles a medida.',
  bajada: 'Cocinas, placares y dormitorios.',
  media: foto,
  tonoHeader: 'oscuro',
  ctaPrimario: { label: 'Pedí tu presupuesto', accion: 'presupuesto', idTracking: 'hero' },
  accesoB2B: {
    texto: '¿Sos constructora o desarrolladora?',
    cta: {
      label: 'Cotizá tu obra',
      accion: 'link',
      link: { tipo: 'ruta', ruta: '/constructoras' },
    },
  },
}

const contexto: ContextoSeccion = {
  mostrarAvisos: false,
  whatsapp: null,
  avisoIlustrativas: 'Imágenes ilustrativas.',
  contacto: null,
}

describe('Hero', () => {
  it('un solo H1 con el titular completo para lectores de pantalla y el texto una sola vez (las máscaras son decorativas)', () => {
    render(<Hero bloque={bloque} contexto={contexto} />)
    const h1 = screen.getByRole('heading', { level: 1, name: bloque.titular })
    expect(h1).toHaveProperty('id', 'hero-titulo')
    // Sin copia oculta: los buscadores leen el titular una vez, no dos.
    expect(h1.textContent?.replace(/\s+/g, ' ').trim()).toBe(bloque.titular)
    expect(h1.querySelector('[aria-hidden="true"]')?.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      bloque.titular,
    )
    expect(screen.getByRole('region', { name: bloque.titular })).toBeTruthy()
  })

  it('CTA primario a /presupuesto con el origen y acceso B2B como link de texto', () => {
    render(<Hero bloque={bloque} contexto={contexto} />)
    const cta = screen.getByRole('link', { name: 'Pedí tu presupuesto' })
    expect(cta.getAttribute('href')).toBe('/presupuesto?origen=%2F')
    expect(cta.dataset.tracking).toBe('hero')
    const b2b = screen.getByRole('link', { name: 'Cotizá tu obra' })
    expect(b2b.getAttribute('href')).toBe('/constructoras')
    expect(b2b.closest('p')?.textContent).toContain('¿Sos constructora o desarrolladora?')
  })

  it('la imagen es la del LCP (prioridad alta) y marca al header para ir transparente encima', () => {
    const { container } = render(<Hero bloque={bloque} contexto={contexto} />)
    expect(screen.getByRole('img', { name: foto.alt }).getAttribute('fetchpriority')).toBe('high')
    const seccion = container.querySelector('section')
    expect(seccion?.getAttribute('data-header-sobre-imagen')).toBe('oscuro')
    // Con tono oscuro no hace falta la sombra de arriba.
    expect(container.querySelector('.hero-sombra')).toBeNull()
  })

  it('tono claro por defecto: suma la sombra suave para el menú', () => {
    const { container } = render(
      <Hero bloque={{ ...bloque, tonoHeader: null }} contexto={contexto} />,
    )
    expect(container.querySelector('section')?.getAttribute('data-header-sobre-imagen')).toBe(
      'claro',
    )
    expect(container.querySelector('.hero-sombra')).not.toBeNull()
  })

  it('la marca "Ejemplo" sale solo con los avisos activos', () => {
    render(<Hero bloque={bloque} contexto={contexto} />)
    expect(screen.queryByText('Ejemplo')).toBeNull()
    cleanup()
    render(<Hero bloque={bloque} contexto={{ ...contexto, mostrarAvisos: true }} />)
    expect(screen.getByText('Ejemplo')).toBeTruthy()
  })

  it('sin imagen poblada no marca al header (quedaría transparente sobre la crema)', () => {
    const { container } = render(<Hero bloque={{ ...bloque, media: 1 }} contexto={contexto} />)
    expect(container.querySelector('section')?.hasAttribute('data-header-sobre-imagen')).toBe(false)
    expect(screen.getByRole('heading', { level: 1 })).toBeTruthy()
  })
})

describe('RenderBlocks', () => {
  it('respeta el orden, omite las secciones ocultas y los bloques todavía sin componente', () => {
    const bloques = [
      { ...bloque, id: 'a', titular: 'Primero' },
      { ...bloque, id: 'b', titular: 'Oculto', oculto: true },
      { blockType: 'inexistente', id: 'c', tema: 'crema', frase: 'Sin componente' },
    ] as unknown as BloqueHome[]
    render(<RenderBlocks bloques={bloques} contexto={contexto} />)
    expect(screen.getAllByRole('heading', { level: 1 }).map((h) => h.id)).toEqual(['hero-titulo'])
    expect(screen.queryByText('Oculto')).toBeNull()
    expect(screen.queryByText('Sin componente')).toBeNull()
  })
})
