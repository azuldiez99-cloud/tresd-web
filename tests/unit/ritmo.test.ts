import { describe, expect, it } from 'vitest'

import { alternarFondos, fondosRepetidos, validarRitmo } from '@/lib/ritmo'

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

describe('alternarFondos (plantillas armadas por código)', () => {
  it('alterna crema y lino y respeta los fondos propios, sin repetir con los vecinos', () => {
    expect(alternarFondos(['auto', 'auto', 'auto', 'carbon', 'auto', 'auto', 'cobre'])).toEqual([
      'crema',
      'lino',
      'crema',
      'carbon',
      'lino',
      'crema',
      'cobre',
    ])
  })

  it('mira la sección siguiente: una automática antes de una lino queda crema', () => {
    const fondos = alternarFondos(['auto', 'carbon', 'auto', 'lino'])
    expect(fondos).toEqual(['crema', 'carbon', 'crema', 'lino'])
    for (let i = 1; i < fondos.length; i++) expect(fondos[i]).not.toBe(fondos[i - 1])
  })
})
