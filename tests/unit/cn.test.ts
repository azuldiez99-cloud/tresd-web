import { describe, expect, it } from 'vitest'

import { cn } from '@/lib/cn'

describe('cn', () => {
  it('une clases y descarta valores falsos', () => {
    expect(cn('a', false, undefined, 'b')).toBe('a b')
  })

  it('resuelve conflictos de Tailwind a favor de la última clase', () => {
    expect(cn('p-2 text-sm', 'p-4')).toBe('text-sm p-4')
  })

  it('no confunde los estilos tipográficos propios con colores de texto', () => {
    expect(cn('text-h1', 'text-fg-heading')).toBe('text-h1 text-fg-heading')
    expect(cn('text-eyebrow text-fg-muted', 'text-accent-text')).toBe(
      'text-eyebrow text-accent-text',
    )
    expect(cn('text-h2', 'text-h3')).toBe('text-h3')
  })
})
