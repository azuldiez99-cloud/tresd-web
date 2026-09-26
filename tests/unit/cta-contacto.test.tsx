import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Contacto } from '@/components/sections/Contacto'
import { CtaPresupuesto } from '@/components/sections/CtaPresupuesto'
import type { Bloque, ContextoSeccion } from '@/components/sections/types'
import { datosDeContacto, type DatosContacto } from '@/lib/contacto'
import type { Contacto as ContactoGlobal, Media } from '@/payload-types'

vi.mock('next/navigation', () => ({ usePathname: () => '/' }))

afterEach(cleanup)

const WA = 'https://wa.me/5492995958060?text=Hola'

const datos: DatosContacto = {
  telefono: { texto: '299 595-8060', confirmado: true, href: 'tel:+542995958060' },
  whatsapp: { texto: '5492995958060', confirmado: false, href: WA, visible: '299 595-8060' },
  email: { texto: 'contacto@ejemplo.com', confirmado: false, href: 'mailto:contacto@ejemplo.com' },
  taller: { texto: 'Plottier, Neuquén', confirmado: true },
  horarios: null,
  zona: 'Neuquén y Río Negro',
  localidades: [],
  localidadTaller: 'Plottier',
  redes: [],
  mapa: null,
}

const contexto: ContextoSeccion = {
  mostrarAvisos: true,
  whatsapp: WA,
  avisoIlustrativas: 'Imágenes ilustrativas.',
  contacto: datos,
}

const cta: Bloque<'ctaPresupuesto'> = {
  blockType: 'ctaPresupuesto',
  tema: 'cobre',
  titular: '¿Tenés un proyecto? Contanos qué necesitás.',
  ctaPrimario: { label: 'Pedí tu presupuesto', accion: 'presupuesto' },
  mostrarWhatsApp: true,
}

const contacto: Bloque<'contacto'> = {
  blockType: 'contacto',
  tema: 'crema',
  titular: 'Hablemos de tu proyecto.',
  cta: { label: 'Pedí tu presupuesto', accion: 'presupuesto', variante: 'secundario' },
  mostrarDatos: true,
  mostrarMapa: true,
}

describe('CtaPresupuesto', () => {
  it('titular, un botón a /presupuesto con el origen y WhatsApp; nada más', () => {
    render(<CtaPresupuesto bloque={cta} contexto={contexto} />)
    expect(screen.getByRole('heading', { level: 2, name: cta.titular })).toBeTruthy()
    const links = screen.getAllByRole('link')
    expect(links).toHaveLength(2)
    expect(links[0]!.getAttribute('href')).toMatch(/^\/presupuesto\?origen=/)
    expect(links[1]!.getAttribute('href')).toBe(WA)
  })

  it('sin WhatsApp publicable o con el link apagado, solo el botón', () => {
    render(<CtaPresupuesto bloque={cta} contexto={{ ...contexto, whatsapp: null }} />)
    expect(screen.getAllByRole('link')).toHaveLength(1)
    cleanup()
    render(<CtaPresupuesto bloque={{ ...cta, mostrarWhatsApp: false }} contexto={contexto} />)
    expect(screen.getAllByRole('link')).toHaveLength(1)
  })
})

describe('Contacto', () => {
  it('botón a /presupuesto y los datos publicables, con los no confirmados marcados', () => {
    render(<Contacto bloque={contacto} contexto={contexto} />)
    expect(screen.getByRole('link', { name: 'Pedí tu presupuesto' }).getAttribute('href')).toMatch(
      /^\/presupuesto/,
    )
    expect(screen.getByRole('link', { name: '299 595-8060' }).getAttribute('href')).toBe(
      'tel:+542995958060',
    )
    expect(screen.getAllByText('Ejemplo')).toHaveLength(2)
    // En la propia sección la zona no linkea a /contacto.
    expect(screen.getByText('Neuquén y Río Negro').closest('a')).toBeNull()
  })

  it('sin datos (apagados en el bloque) queda el titular y el botón', () => {
    render(<Contacto bloque={{ ...contacto, mostrarDatos: false }} contexto={contexto} />)
    expect(screen.queryByText('Plottier, Neuquén')).toBeNull()
    expect(screen.getByRole('link', { name: 'Pedí tu presupuesto' })).toBeTruthy()
  })

  it('el mapa estático, si existe, es un link a Google Maps con nombre propio', () => {
    const mapa = {
      imagen: { url: '/api/media/file/mapa.png', alt: 'Mapa', width: 1600, height: 700 },
      href: 'https://maps.google.com/?q=Plottier',
      confirmado: true,
    }
    render(<Contacto bloque={contacto} contexto={{ ...contexto, contacto: { ...datos, mapa } }} />)
    const link = screen.getByRole('link', { name: /Abrir en Google Maps/ })
    expect(link.getAttribute('href')).toBe(mapa.href)
    expect(link.querySelector('img')?.alt).toBe('')
    cleanup()
    render(
      <Contacto
        bloque={{ ...contacto, mostrarMapa: false }}
        contexto={{ ...contexto, contacto: { ...datos, mapa } }}
      />,
    )
    expect(screen.queryByRole('link', { name: /Google Maps/ })).toBeNull()
  })
})

describe('datosDeContacto · mapa', () => {
  const imagen = { id: 1, url: '/api/media/file/mapa.png', alt: 'Mapa' } as Media
  const global = (mapsUrl: { valor: string; confirmado: boolean }, mapaImagen?: Media) =>
    ({ mapsUrl, mapaImagen }) as unknown as ContactoGlobal

  it('solo con imagen y un link publicable', () => {
    const confirmado = { valor: 'https://maps.google.com/?q=x', confirmado: true }
    expect(datosDeContacto(global(confirmado, imagen), false).mapa?.href).toBe(confirmado.valor)
    expect(datosDeContacto(global(confirmado), false).mapa).toBeNull()
    const sinConfirmar = { ...confirmado, confirmado: false }
    expect(datosDeContacto(global(sinConfirmar, imagen), false).mapa).toBeNull()
    expect(datosDeContacto(global(sinConfirmar, imagen), true).mapa?.confirmado).toBe(false)
  })
})
