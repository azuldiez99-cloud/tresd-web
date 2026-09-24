import { describe, expect, it } from 'vitest'

import { cn } from '@/lib/cn'

describe('cn', () => {
  it('une clases y descarta valores falsos', () => {
    expect(cn('a', false, undefined, 'b')).toBe('a b')
  })

  it('resuelve conflictos de Tailwind a favor de la última clase', () => {
    expect(cn('p-2 text-sm', 'p-4')).toBe('text-sm p-4')
  })
})
