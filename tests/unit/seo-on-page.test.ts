import { describe, expect, it } from 'vitest'

import type { DatosContacto } from '@/lib/contacto'
import { armarLlms } from '@/lib/seo/llms'
import { armarSitemap } from '@/lib/seo/sitemap'
import { SEO, SEO_HOME } from '@/seed/datos'

const BASE = 'https://tresd.com.ar'

describe('SEO del seed (Paso 4.1, docs/08 §2)', () => {
  // La plantilla por defecto de Ajustes → SEO (metadata.ts la importa con el entorno del servidor).
  const conPlantilla = (t: string) => `${t} · TRES D Amoblamientos`

  it('cada título entra en 60 caracteres con la plantilla y cada descripción tiene 140–160', () => {
    for (const s of SEO) {
      if (s.title) expect(conPlantilla(s.title).length, s.slug).toBeLessThanOrEqual(60)
      expect(s.description.length, s.slug).toBeGreaterThanOrEqual(140)
      expect(s.description.length, s.slug).toBeLessThanOrEqual(160)
    }
    expect(SEO_HOME.length).toBeGreaterThanOrEqual(140)
    expect(SEO_HOME.length).toBeLessThanOrEqual(160)
  })

  it('sin títulos ni descripciones repetidos', () => {
    const titulos = SEO.flatMap((s) => (s.title ? [s.title] : []))
    const descripciones = [SEO_HOME, ...SEO.map((s) => s.description)]
    expect(new Set(titulos).size).toBe(titulos.length)
    expect(new Set(descripciones).size).toBe(descripciones.length)
  })
})

describe('sitemap: rutas fijas con página del CMS', () => {
  it('una ruta fija cuya página es de ejemplo no va (sería un noindex en el sitemap) y toma la fecha de la página', () => {
    const urls = armarSitemap(
      BASE,
      [
        { ruta: '/', prioridad: 1 },
        { ruta: '/constructoras', prioridad: 0.9 },
        { ruta: '/nosotros', prioridad: 0.6 },
      ],
      {
        paginas: [
          { slug: 'constructoras', updatedAt: '2026-09-20', esPlaceholder: true },
          { slug: 'nosotros', updatedAt: '2026-09-21' },
        ],
      },
    )
    expect(urls.map((u) => u.url)).toEqual([`${BASE}/`, `${BASE}/nosotros`])
    expect(urls[1]?.lastModified).toEqual(new Date('2026-09-21'))
  })
})

describe('/llms.txt', () => {
  const contacto: DatosContacto = {
    telefono: { texto: '299 595-8060', confirmado: true, href: 'tel:+5492995958060' },
    whatsapp: null,
    email: null,
    taller: { texto: 'Plottier, Neuquén', confirmado: true },
    horarios: null,
    zona: null,
    localidades: [{ provincia: 'Neuquén', localidades: ['Neuquén', 'Plottier'] }],
    localidadTaller: 'Plottier',
    redes: [{ red: 'instagram', url: 'https://www.instagram.com/tresdamoblamientos/' }],
    mapa: null,
  }

  it('empresa, datos confirmados y páginas con link absoluto; las secciones vacías no aparecen', () => {
    const texto = armarLlms({
      base: BASE,
      nombre: 'TRES D Amoblamientos',
      descripcion: 'Diseñamos, fabricamos e instalamos muebles a medida.',
      contacto,
      secciones: [
        {
          titulo: 'Muebles a medida',
          entradas: [
            {
              titulo: 'Cocinas a medida',
              ruta: '/muebles-a-medida/cocinas',
              descripcion: 'Bajo mesadas.',
            },
          ],
        },
        { titulo: 'Proyectos', entradas: [] },
      ],
    })
    expect(texto.startsWith('# TRES D Amoblamientos\n\n> Diseñamos')).toBe(true)
    expect(texto).toContain('- Taller: Plottier, Neuquén')
    expect(texto).toContain('- Zona de trabajo: Neuquén, Plottier (Neuquén)')
    expect(texto).toContain('- Teléfono: 299 595-8060')
    expect(texto).toContain('- Instagram: https://www.instagram.com/tresdamoblamientos/')
    expect(texto).toContain(
      '- [Cocinas a medida](https://tresd.com.ar/muebles-a-medida/cocinas): Bajo mesadas.',
    )
    expect(texto).not.toContain('## Proyectos')
    expect(texto).not.toContain('Email')
  })
})
