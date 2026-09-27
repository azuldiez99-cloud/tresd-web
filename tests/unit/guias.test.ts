import { describe, expect, it } from 'vitest'

import {
  type BloqueGuia,
  crearAnclas,
  fechaDeRevision,
  minutosDeLectura,
  titulosDeGuia,
} from '@/lib/guias'
import { rutaPublica } from '@/lib/rutas'
import { schemaArticulo } from '@/lib/seo/schemas'
import { armarSitemap } from '@/lib/seo/sitemap'
import { GUIAS, SEO } from '@/seed/datos'
import { richText } from '@/seed/helpers'

const BASE = 'https://tresd.com.ar'

const texto = (parrafos: string[]): BloqueGuia =>
  ({ blockType: 'guiaTexto', contenido: richText(parrafos) }) as BloqueGuia

describe('guías: índice y anclas', () => {
  const contenido = [
    texto(['Intro.', '## Profundidad', 'Texto.', '## Barrales: según lo que colgás']),
    { blockType: 'guiaMedidas', titular: 'Medidas', filas: [] } as unknown as BloqueGuia,
    texto(['## Profundidad', 'Otra vez el mismo título.']),
  ]

  it('toma solo los H2 de los textos, en orden, con ids sin tildes y únicos', () => {
    expect(titulosDeGuia(contenido)).toEqual([
      { id: 'profundidad', texto: 'Profundidad' },
      { id: 'barrales-segun-lo-que-colgas', texto: 'Barrales: según lo que colgás' },
      { id: 'profundidad-2', texto: 'Profundidad' },
    ])
  })

  it('crearAnclas entrega los mismos ids en el orden en que se pintan los títulos', () => {
    const ancla = crearAnclas(titulosDeGuia(contenido))
    expect(ancla('Profundidad')).toBe('profundidad')
    expect(ancla('Barrales: según lo que colgás')).toBe('barrales-segun-lo-que-colgas')
    expect(ancla('Profundidad')).toBe('profundidad-2')
    expect(ancla('Profundidad')).toBeUndefined()
  })
})

describe('guías: minutos de lectura y fecha', () => {
  it('cuenta textos, tablas y epígrafes a ~200 palabras por minuto, mínimo 1', () => {
    const largo = texto([Array.from({ length: 600 }, () => 'palabra').join(' ')])
    expect(minutosDeLectura([largo])).toBe(3)
    expect(minutosDeLectura([texto(['Corto.'])])).toBe(1)
    expect(
      minutosDeLectura([
        {
          blockType: 'guiaMedidas',
          titular: 'a b',
          filas: [{ concepto: Array(197).fill('x').join(' '), medida: '1 cm' }],
        } as BloqueGuia,
      ]),
    ).toBe(1)
  })

  it('la fecha de revisión se lee en castellano, en hora argentina; vacía, no hay fecha', () => {
    expect(fechaDeRevision('2026-09-27T12:00:00.000Z')).toBe('27 de septiembre de 2026')
    expect(fechaDeRevision(null)).toBeNull()
    expect(fechaDeRevision('no es una fecha')).toBeNull()
  })
})

describe('guías: rutas, sitemap y schema', () => {
  it('cada guía vive en /guias/<slug> y entra al sitemap solo si es real', () => {
    expect(rutaPublica('guias', 'medidas-de-cocina')).toBe('/guias/medidas-de-cocina')
    const urls = armarSitemap(BASE, [], {
      guias: [
        { slug: 'medidas-de-cocina', updatedAt: '2026-09-27' },
        { slug: 'de-ejemplo', updatedAt: '2026-09-27', esPlaceholder: true },
      ],
    })
    expect(urls).toEqual([
      {
        url: `${BASE}/guias/medidas-de-cocina`,
        lastModified: new Date('2026-09-27'),
        priority: 0.6,
      },
    ])
  })

  it('Article con la organización como autora y editora', () => {
    const s = schemaArticulo(BASE, {
      titulo: 'Cocina a medida: medidas de referencia',
      descripcion: 'Altura de la mesada.',
      ruta: '/guias/medidas-de-cocina',
      publicado: '2026-09-20T00:00:00.000Z',
      modificado: '2026-09-27T12:00:00.000Z',
    })
    expect(s).toMatchObject({
      '@type': 'Article',
      headline: 'Cocina a medida: medidas de referencia',
      url: `${BASE}/guias/medidas-de-cocina`,
      author: { '@id': `${BASE}/#organizacion` },
      publisher: { '@id': `${BASE}/#organizacion` },
      dateModified: '2026-09-27T12:00:00.000Z',
    })
    expect(s).not.toHaveProperty('image')
  })
})

describe('guías del seed', () => {
  it('cada guía tiene SEO propio, un índice de al menos 3 títulos y una tabla de medidas', () => {
    for (const g of GUIAS) {
      expect(
        SEO.some((s) => s.coleccion === 'guias' && s.slug === g.slug),
        g.slug,
      ).toBe(true)
      const contenido = g.contenido.map((b) =>
        b.tipo === 'texto' ? texto(b.parrafos) : ({ blockType: 'guiaImagen' } as BloqueGuia),
      )
      expect(titulosDeGuia(contenido).length, g.slug).toBeGreaterThanOrEqual(3)
      expect(g.contenido.some((b) => b.tipo === 'medidas')).toBe(true)
      expect(g.titulo.length).toBeLessThanOrEqual(70)
      expect(g.resumen.length).toBeLessThanOrEqual(200)
    }
  })
})
