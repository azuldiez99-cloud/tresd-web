import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

import { contraste, leerPaleta, TEMAS, verificarContrastes } from '@/lib/design/contrast'

const css = readFileSync(resolve(process.cwd(), 'src/styles/tokens.css'), 'utf8')

describe('contraste', () => {
  it('calcula los extremos de WCAG', () => {
    expect(contraste('#000000', '#ffffff')).toBeCloseTo(21, 5)
    expect(contraste('#777777', '#777777')).toBe(1)
  })

  it('coincide con los valores documentados en docs/02 §2.3', () => {
    const p = leerPaleta(css)
    expect(contraste(p.tinta!, p.crema!)).toBeCloseTo(14.4, 1)
    expect(contraste(p.cobre!, p.crema!)).toBeCloseTo(5.1, 1)
    expect(contraste(p['linea-ui']!, p.crema!)).toBeCloseTo(3.5, 1)
  })
})

describe('tokens.css', () => {
  it('define la paleta completa de docs/02 §2.1', () => {
    expect(Object.keys(leerPaleta(css))).toHaveLength(15)
  })

  const resultados = verificarContrastes(css)

  it.each(TEMAS)('el tema %s cumple AA en todas sus combinaciones', (tema) => {
    const fallas = resultados
      .filter((r) => r.tema === tema && !r.cumple)
      .map((r) => `${r.descripcion} (--${r.fg} / --${r.bg}): ${r.ratio.toFixed(2)} < ${r.minimo}`)
    expect(fallas).toEqual([])
  })
})
