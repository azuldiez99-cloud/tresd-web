import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { Button } from '@/components/ui/Button'
import { UI } from '@/lib/ui-strings'

afterEach(cleanup)

describe('Button', () => {
  it('sin href es un <button> de tipo button (no envía formularios por error)', () => {
    render(<Button>Enviar</Button>)
    const boton = screen.getByRole('button', { name: 'Enviar' })
    expect(boton.tagName).toBe('BUTTON')
    expect(boton.getAttribute('type')).toBe('button')
  })

  it('respeta type="submit" cuando se pide', () => {
    render(<Button type="submit">Enviar</Button>)
    expect(screen.getByRole('button').getAttribute('type')).toBe('submit')
  })

  it('con href es un link, no un botón', () => {
    render(<Button href="/contacto">Contacto</Button>)
    const link = screen.getByRole('link', { name: 'Contacto' })
    expect(link.getAttribute('href')).toBe('/contacto')
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('aplica la variante: primario por defecto, secundario si se pide', () => {
    render(
      <>
        <Button>Uno</Button>
        <Button variante="secundario">Dos</Button>
      </>,
    )
    expect(screen.getByRole('button', { name: 'Uno' }).className).toContain('btn-primary')
    expect(screen.getByRole('button', { name: 'Dos' }).className).toContain('btn-secondary')
  })

  it('la flecha es decorativa: no cambia el nombre accesible', () => {
    render(
      <Button href="/presupuesto" flecha>
        Pedí tu presupuesto
      </Button>,
    )
    expect(screen.getByRole('link', { name: 'Pedí tu presupuesto' })).toBeTruthy()
  })

  it('un link externo en pestaña nueva lleva rel seguro y aviso para lectores de pantalla', () => {
    render(
      <Button href="https://example.com" nuevaPestana>
        Catálogo
      </Button>,
    )
    const link = screen.getByRole('link')
    expect(link.getAttribute('target')).toBe('_blank')
    expect(link.getAttribute('rel')).toBe('noopener noreferrer')
    expect(link.textContent).toContain(UI.nuevaPestana)
  })

  it('tel: y mailto: no abren pestaña ni llevan rel', () => {
    render(<Button href="tel:+540000000000">Llamar</Button>)
    const link = screen.getByRole('link')
    expect(link.getAttribute('target')).toBeNull()
    expect(link.getAttribute('rel')).toBeNull()
  })

  it('anchoCompleto solo afecta al primario', () => {
    render(
      <>
        <Button anchoCompleto>Uno</Button>
        <Button anchoCompleto variante="secundario">
          Dos
        </Button>
      </>,
    )
    expect(screen.getByRole('button', { name: 'Uno' }).className).toContain('w-full')
    expect(screen.getByRole('button', { name: 'Dos' }).className).not.toContain('w-full')
  })
})
