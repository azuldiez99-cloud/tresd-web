import { describe, expect, it } from 'vitest'

import { fondosRepetidos, validarRitmo } from '@/lib/ritmo'

const s = (blockType: string, tema: string, oculto = false) => ({ blockType, tema, oculto })

describe('ritmo del home (docs/06 §2)', () => {
  it('el orden por defecto no repite fondos (el hero cuenta como imagen)', () => {
    const home = [
      s('hero', 'crema'),
      s('quienesSomos', 'crema'),
      s('servicios', 'lino'),
      s('experiencia', 'carbon'),
      s('queFabricamos', 'crema'),
      s('materialesAdelanto', 'lino'),
      s('fabricacion', 'nogal'),
      s('proceso', 'crema'),
      s('proyectoDestacado', 'carbon'),
      s('ctaPresupuesto', 'cobre'),
      s('contacto', 'crema'),
    ]
    expect(fondosRepetidos(home)).toEqual([])
    expect(validarRitmo(home)).toBe(true)
  })

  it('marca las posiciones de dos secciones visibles seguidas con el mismo fondo', () => {
    const home = [s('hero', 'crema'), s('servicios', 'lino'), s('materialesAdelanto', 'lino')]
    expect(fondosRepetidos(home)).toEqual([[2, 3]])
    expect(validarRitmo(home)).toMatch(/2 y 3/)
  })

  it('las ocultas no cuentan: lo que importa es lo que se ve', () => {
    const home = [s('servicios', 'lino'), s('experiencia', 'carbon', true), s('materiales', 'lino')]
    expect(fondosRepetidos(home)).toEqual([[1, 3]])
    expect(fondosRepetidos([s('a', 'lino'), s('b', 'lino', true), s('c', 'crema')])).toEqual([])
  })
})
