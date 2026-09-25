import { describe, expect, it } from 'vitest'

import { hrefPresupuesto } from '@/components/layout/BotonCta.client'
import { datosDeContacto, datoVisible, hrefTelefono, numeroLegible } from '@/lib/contacto'
import { resolverCta, resolverLink } from '@/lib/links'
import { navDesdeCMS } from '@/lib/navegacion'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import type { Contacto, Navegacion } from '@/payload-types'

describe('buildWhatsAppUrl', () => {
  it('arma wa.me con el mensaje codificado y reemplaza los marcadores', () => {
    expect(
      buildWhatsAppUrl('54 9 299 595-8060', 'Hola, consulto por {tipologia}.', {
        tipologia: 'cocinas',
      }),
    ).toBe('https://wa.me/5492995958060?text=Hola%2C%20consulto%20por%20cocinas.')
  })

  it('sin mensaje, solo el número; con un número inválido, null', () => {
    expect(buildWhatsAppUrl('5492995958060')).toBe('https://wa.me/5492995958060')
    expect(buildWhatsAppUrl('123')).toBeNull()
  })
})

describe('resolverLink', () => {
  it('resuelve rutas fijas, URLs externas y documentos poblados', () => {
    expect(resolverLink({ tipo: 'ruta', ruta: '/constructoras' })).toEqual({
      href: '/constructoras',
      nuevaPestana: false,
    })
    expect(
      resolverLink({ tipo: 'externo', url: 'https://example.com', nuevaPestana: true }),
    ).toEqual({
      href: 'https://example.com',
      nuevaPestana: true,
    })
    expect(
      resolverLink({
        tipo: 'interno',
        documento: { relationTo: 'tipologias', value: { slug: 'cocinas' } },
      }),
    ).toEqual({ href: '/muebles-a-medida/cocinas', nuevaPestana: false })
  })

  it('un documento sin poblar o un link incompleto no genera destino', () => {
    expect(
      resolverLink({ tipo: 'interno', documento: { relationTo: 'paginas', value: 4 } }),
    ).toBeNull()
    expect(resolverLink({ tipo: 'ruta', ruta: '' })).toBeNull()
    expect(resolverLink(null)).toBeNull()
  })
})

describe('resolverCta', () => {
  it('presupuesto va a /presupuesto; whatsapp necesita número; link usa su destino', () => {
    expect(resolverCta({ label: 'Pedí tu presupuesto', accion: 'presupuesto' }, null)?.href).toBe(
      '/presupuesto',
    )
    expect(resolverCta({ label: 'WhatsApp', accion: 'whatsapp' }, null)).toBeNull()
    expect(
      resolverCta({ label: 'WhatsApp', accion: 'whatsapp' }, 'https://wa.me/1')?.nuevaPestana,
    ).toBe(true)
    expect(
      resolverCta({ label: 'Ver', link: { tipo: 'ruta', ruta: '/proyectos' } }, null)?.href,
    ).toBe('/proyectos')
    expect(resolverCta({ accion: 'presupuesto' }, null)).toBeNull()
  })

  it('agrega el origen al link de presupuesto', () => {
    expect(hrefPresupuesto('/presupuesto', '/muebles-a-medida/cocinas')).toBe(
      '/presupuesto?origen=%2Fmuebles-a-medida%2Fcocinas',
    )
  })
})

describe('datos de contacto', () => {
  it('un dato sin confirmar solo se muestra con los avisos de ejemplo activos', () => {
    const dato = { valor: 'contacto@ejemplo.com', confirmado: false }
    expect(datoVisible(dato, true)).toEqual({ texto: 'contacto@ejemplo.com', confirmado: false })
    expect(datoVisible(dato, false)).toBeNull()
    expect(datoVisible({ valor: '299 595-8060', confirmado: true }, false)?.confirmado).toBe(true)
    expect(datoVisible({ valor: '  ', confirmado: true }, true)).toBeNull()
  })

  it('tel: en formato internacional', () => {
    expect(hrefTelefono('299 595-8060')).toBe('tel:+542995958060')
    expect(hrefTelefono('0299 595-8060')).toBe('tel:+542995958060')
    expect(hrefTelefono('+54 9 299 595 8060')).toBe('tel:+5492995958060')
  })

  it('el WhatsApp se muestra como el teléfono si es el mismo número', () => {
    const tel = { texto: '299 595-8060', confirmado: true }
    expect(numeroLegible('5492995958060', tel)).toBe('299 595-8060')
    expect(numeroLegible('5491112345678', tel)).toBe('+5491112345678')
  })

  it('sin avisos, el footer no publica nada sin confirmar', () => {
    const contacto = {
      id: 1,
      telefono: { valor: '299 595-8060', confirmado: true },
      whatsapp: { valor: '5492995958060', confirmado: false },
      email: { valor: 'contacto@ejemplo.com', confirmado: false },
      localidad: { valor: 'Plottier', confirmado: true },
      provincia: { valor: 'Neuquén', confirmado: true },
    } as Contacto
    const produccion = datosDeContacto(contacto, false)
    expect(produccion.telefono?.href).toBe('tel:+542995958060')
    expect(produccion.whatsapp).toBeNull()
    expect(produccion.email).toBeNull()
    expect(produccion.taller).toEqual({ texto: 'Plottier, Neuquén', confirmado: true })
    expect(datosDeContacto(contacto, true).whatsapp?.href).toBe('https://wa.me/5492995958060')
  })
})

describe('navDesdeCMS', () => {
  it('resuelve ítems e hijos, destaca tipologías y descarta links sin destino', () => {
    const nav = {
      id: 1,
      items: [
        {
          id: 'a',
          label: 'Muebles a medida',
          link: { tipo: 'ruta', ruta: '/muebles-a-medida' },
          hijos: [
            {
              id: 'h1',
              label: 'Cocinas',
              link: {
                tipo: 'interno',
                documento: {
                  relationTo: 'tipologias',
                  value: { slug: 'cocinas', imagenPortada: null },
                },
              },
            },
            { id: 'h2', label: 'Ver todo', link: { tipo: 'ruta', ruta: '/muebles-a-medida' } },
          ],
        },
        { id: 'b', label: 'Roto', link: { tipo: 'interno', documento: null } },
        { id: 'c', label: 'Nosotros', link: { tipo: 'ruta', ruta: '/nosotros' }, soloMobile: true },
      ],
    } as unknown as Navegacion
    const items = navDesdeCMS(nav)
    expect(items.map((i) => i.label)).toEqual(['Muebles a medida', 'Nosotros'])
    expect(items[0]?.hijos.map((h) => [h.label, h.href, h.tipologia])).toEqual([
      ['Cocinas', '/muebles-a-medida/cocinas', true],
      ['Ver todo', '/muebles-a-medida', false],
    ])
    expect(items[1]?.soloMobile).toBe(true)
  })
})
