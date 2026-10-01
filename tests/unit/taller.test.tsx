import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { BotonCta } from '@/components/layout/BotonCta.client'
import { Despiece } from '@/components/sections/Despiece'
import { Fabricacion } from '@/components/sections/Fabricacion'
import { agruparPlacas } from '@/components/sections/FormularioTaller'
import { FormularioTaller } from '@/components/sections/FormularioTaller/Formulario.client'
import type { Bloque, ContextoSeccion } from '@/components/sections/types'
import { emailNotificacion } from '@/lib/emails/consulta'
import { enviarConsultaTaller } from '@/lib/forms/acciones'
import { adjuntosValidos } from '@/lib/forms/comun'
import { reiniciarLimite } from '@/lib/forms/limite'
import { esquemaTaller, type EstadoTaller, leerFormularioTaller } from '@/lib/forms/taller'
import type { Media } from '@/payload-types'

// Servicio de taller (Paso 5.7, D-050): formulario, despiece de ejemplo y accesos.

const { guardar, ruta } = vi.hoisted(() => ({ guardar: vi.fn(), ruta: { actual: '/' } }))
vi.mock('@/lib/forms/guardar', () => ({
  guardarConsultaTaller: guardar,
  guardarConsultaObra: vi.fn(),
  guardarConsultaPresupuesto: vi.fn(),
  AdjuntoIlegible: class extends Error {},
}))
vi.mock('@/lib/queries/paginas', () => ({ getTipologias: async () => [] }))
vi.mock('@/lib/queries/globales', () => ({
  getAjustes: async () => ({ textosFormulario: { error: 'No pudimos guardar tu consulta.' } }),
}))
vi.mock('next/headers', () => ({ headers: async () => new Headers() }))
vi.mock('next/navigation', () => ({ usePathname: () => ruta.actual }))

const INICIAL: EstadoTaller = { estado: 'inicial' }

function formulario(datos: Record<string, string | string[]>) {
  const fd = new FormData()
  for (const [campo, valor] of Object.entries(datos))
    for (const v of [valor].flat()) fd.append(campo, v)
  return fd
}

const VALIDO = {
  placas: ['12', '', '7', '12'],
  cantidadPlacas: '3',
  trabajos: ['canto', 'perforado'],
  entrega: 'retiro',
  plazo: 'en dos semanas',
  mensaje: '',
  nombre: 'Juan Carpintero',
  empresa: 'Taller del Valle',
  telefono: '299 555-0000',
  email: '',
  localidad: 'Cipolletti',
  consentimiento: 'on',
}

beforeEach(() => {
  guardar.mockReset()
  guardar.mockResolvedValue({ id: 1 })
  reiniciarLimite()
  ruta.actual = '/'
  window.history.replaceState(null, '', '/')
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }))
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    },
  )
})

afterEach(cleanup)

describe('esquema del formulario de taller', () => {
  it('acepta un pedido completo: placas sin vacías ni repetidas y la cantidad como número', () => {
    const r = esquemaTaller.safeParse(leerFormularioTaller(formulario(VALIDO)))
    expect(r.success).toBe(true)
    if (!r.success) return
    expect(r.data.placas).toEqual(['12', '7'])
    expect(r.data.cantidadPlacas).toBe(3)
    expect(r.data.trabajos).toEqual(['canto', 'perforado'])
  })

  it('solo pide nombre, un medio de contacto y el consentimiento', () => {
    const r = esquemaTaller.safeParse(leerFormularioTaller(formulario({})))
    expect(r.success).toBe(false)
    const campos = r.success ? [] : r.error.issues.map((i) => i.path[0])
    expect(campos.sort()).toEqual(['consentimiento', 'nombre', 'telefono'])
  })

  it('la cantidad de placas, si viene, es un número entero positivo', () => {
    const mal = esquemaTaller.safeParse(
      leerFormularioTaller(formulario({ ...VALIDO, cantidadPlacas: 'muchas' })),
    )
    expect(mal.success).toBe(false)
    const vacia = esquemaTaller.safeParse(
      leerFormularioTaller(formulario({ ...VALIDO, cantidadPlacas: '' })),
    )
    expect(vacia.success && vacia.data.cantidadPlacas).toBe('')
  })

  it('rechaza placas que no son ids, más de seis y trabajos u opciones de entrega desconocidos', () => {
    const casos = [
      { placas: ['travertino'] },
      { placas: ['1', '2', '3', '4', '5', '6', '7'] },
      { trabajos: ['laqueado'] },
      { entrega: 'a domicilio' },
    ]
    for (const caso of casos)
      expect(
        esquemaTaller.safeParse(leerFormularioTaller(formulario({ ...VALIDO, ...caso }))).success,
      ).toBe(false)
  })

  it('los adjuntos aceptan despieces en DXF, Excel y CSV, además de planos y fotos', () => {
    const archivo = (nombre: string) => new File([new Uint8Array(10)], nombre)
    for (const nombre of ['corte.dxf', 'lista.XLSX', 'lista.xls', 'lista.csv', 'plano.pdf'])
      expect(adjuntosValidos([archivo(nombre)])).toBe(true)
    expect(adjuntosValidos([archivo('lista.numbers')])).toBe(false)
  })
})

describe('enviarConsultaTaller (server action)', () => {
  it('guarda un pedido válido con sus placas y el origen, y saluda por el nombre', async () => {
    const estado = await enviarConsultaTaller(
      INICIAL,
      formulario({ ...VALIDO, origen: '/servicio-de-taller' }),
    )
    expect(estado).toEqual({ estado: 'ok', nombre: 'Juan' })
    const [datos, archivos, opciones] = guardar.mock.calls[0]!
    expect(datos).toMatchObject({ placas: ['12', '7'], cantidadPlacas: 3, entrega: 'retiro' })
    expect(archivos).toEqual([])
    expect(opciones.origen).toBe('/servicio-de-taller')
  })

  it('con errores devuelve lo escrito y no guarda', async () => {
    const estado = await enviarConsultaTaller(INICIAL, formulario({ ...VALIDO, nombre: '' }))
    expect(estado.estado).toBe('error')
    if (estado.estado !== 'error') return
    expect(Object.keys(estado.errores)).toEqual(['nombre'])
    expect(estado.valores.empresa).toBe('Taller del Valle')
    expect(guardar).not.toHaveBeenCalled()
  })
})

describe('placas del selector', () => {
  it('se agrupan por línea en el orden del catálogo; las que no tienen línea van al final', () => {
    const grupos = agruparPlacas([
      { id: 1, nombre: 'Travertino', slug: 'imperial-travertino', linea: { nombre: 'Imperial' } },
      { id: 2, nombre: 'Blanco', slug: 'blanco', linea: null },
      { id: 3, nombre: 'Tribal', slug: 'imperial-tribal', linea: { nombre: 'Imperial' } },
      { id: 4, nombre: 'Seda', slug: 'nature-seda', linea: { nombre: 'Nature' } },
    ])
    expect(grupos.map((g) => g.linea)).toEqual(['Imperial', 'Nature', 'Otras placas'])
    expect(grupos[0]!.placas.map((p) => p.nombre)).toEqual(['Travertino', 'Tribal'])
  })
})

describe('email de aviso', () => {
  it('un pedido de taller lista las placas, lo que pide además del corte, la entrega y el plazo', () => {
    const e = emailNotificacion(
      {
        id: 7,
        tipo: 'taller',
        nombre: 'Juan Carpintero',
        empresa: 'Taller del Valle',
        telefono: '299 555-0000',
        necesidades: [],
        taller: {
          placas: ['Travertino', 'Tribal'],
          cantidadPlacas: 3,
          trabajos: ['Pegado de canto', 'Perforado'],
          entrega: 'retiro',
          plazo: 'en dos semanas',
        },
        adjuntos: 1,
      },
      'https://tresd.com.ar/admin/collections/consultas/7',
    )
    expect(e.asunto).toBe('Nueva consulta: Juan Carpintero · Servicio de taller')
    expect(e.texto).toContain('Placas: Travertino, Tribal')
    expect(e.texto).toContain('Cantidad de placas: 3')
    expect(e.texto).toContain('Además del corte: Pegado de canto, Perforado')
    expect(e.texto).toContain('Retiro o envío: Retiro en el taller')
    expect(e.texto).toContain('Para cuándo: en dos semanas')
    expect(e.texto).not.toContain('Qué necesita')
  })
})

describe('FormularioTaller (componente)', () => {
  const props = {
    accion: enviarConsultaTaller,
    grupos: [
      {
        linea: 'Imperial',
        placas: [
          { id: 1, nombre: 'Travertino', slug: 'imperial-travertino' },
          { id: 3, nombre: 'Tribal', slug: 'imperial-tribal' },
        ],
      },
    ],
    textos: { exito: 'Recibimos tu consulta, {nombre}.', queSigue: null, error: null },
    whatsapp: null,
    privacidad: '/politica-de-privacidad',
    origen: '/servicio-de-taller',
  }

  it('cada campo tiene su rótulo, y el corte, el canto y la entrega son opciones', () => {
    render(<FormularioTaller {...props} />)
    for (const rotulo of [/Despiece o lista de corte/, /Cantidad estimada de placas/, 'Nombre'])
      expect(screen.getByLabelText(rotulo)).toBeTruthy()
    expect(screen.getByRole('combobox', { name: 'Placa 1' })).toBeTruthy()
    expect(screen.getByRole('checkbox', { name: 'Pegado de canto' })).toBeTruthy()
    expect(screen.getByRole('checkbox', { name: 'Mecanizado CNC' })).toBeTruthy()
    expect(screen.getByRole('radio', { name: 'Retiro en el taller' })).toBeTruthy()
  })

  it('"Pedir corte en este material" llega con la placa elegida (?placa=)', () => {
    window.history.replaceState(null, '', '/servicio-de-taller?placa=imperial-tribal')
    render(<FormularioTaller {...props} />)
    const placa = screen.getByRole('combobox', { name: 'Placa 1' }) as HTMLSelectElement
    expect(placa.value).toBe('3')
  })

  it('se pueden sumar placas hasta seis, y quitarlas', () => {
    render(<FormularioTaller {...props} />)
    const sumar = () => fireEvent.click(screen.getByRole('button', { name: /Sumar otra placa/ }))
    for (let i = 0; i < 5; i++) sumar()
    expect(screen.getAllByRole('combobox')).toHaveLength(6)
    expect(screen.queryByRole('button', { name: /Sumar otra placa/ })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Quitar la placa 6' }))
    expect(screen.getAllByRole('combobox')).toHaveLength(5)
  })
})

describe('Despiece (qué necesitamos de vos)', () => {
  const bloque: Bloque<'despiece'> = {
    blockType: 'despiece',
    tema: 'lino',
    titular: 'Qué necesitamos de vos.',
    items: [
      { id: 'a', titulo: 'Las medidas', detalle: 'En milímetros.' },
      { id: 'b', titulo: 'El canto', detalle: null },
    ],
    ejemplo: {
      titulo: 'Ejemplo: bajo mesada de 60 cm',
      filas: [{ id: 'f', pieza: 'Lateral', medidas: '720 × 560', cantidad: 2, canto: null }],
    },
  }
  const contexto: ContextoSeccion = {
    mostrarAvisos: false,
    whatsapp: null,
    avisoIlustrativas: '',
    contacto: null,
  }

  it('lista lo que hay que mandar y muestra el despiece como tabla con su título', () => {
    render(<Despiece bloque={bloque} contexto={contexto} />)
    expect(screen.getByRole('heading', { level: 2, name: 'Qué necesitamos de vos.' })).toBeTruthy()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    const tabla = screen.getByRole('table', { name: 'Ejemplo: bajo mesada de 60 cm' })
    const columnas = within(tabla)
      .getAllByRole('columnheader')
      .map((c) => c.textContent)
    expect(columnas).toEqual(['Pieza', 'Medidas (mm)', 'Cantidad', 'Canto'])
    expect(within(tabla).getByRole('rowheader', { name: 'Lateral' })).toBeTruthy()
    expect(within(tabla).getByText('—')).toBeTruthy()
  })
})

describe('accesos al servicio de taller', () => {
  const imagen = { id: 1, url: '/a.png', alt: 'Taller', width: 1500, height: 1000 } as Media

  it('Fabricación propia muestra "¿Sos carpintero? Usá nuestro taller"', () => {
    const bloque: Bloque<'fabricacion'> = {
      blockType: 'fabricacion',
      tema: 'nogal',
      titular: 'Lo que ves instalado, primero se fabrica en nuestro taller.',
      capacidades: [
        { id: 'a', nombre: 'Corte', imagen },
        { id: 'b', nombre: 'CNC', imagen },
        { id: 'c', nombre: 'Armado', imagen },
      ],
      acceso: {
        texto: '¿Sos carpintero?',
        cta: {
          label: 'Usá nuestro taller',
          accion: 'link',
          link: { tipo: 'ruta', ruta: '/servicio-de-taller' },
        },
      },
    }
    render(
      <Fabricacion
        bloque={bloque}
        contexto={{ mostrarAvisos: false, whatsapp: null, avisoIlustrativas: '', contacto: null }}
      />,
    )
    const links = screen.getAllByRole('link', { name: 'Usá nuestro taller' })
    expect(links.every((l) => l.getAttribute('href') === '/servicio-de-taller')).toBe(true)
    expect(links[0]!.closest('p')?.textContent).toContain('¿Sos carpintero?')
  })

  it('en la página del taller, "Pedí tu presupuesto" del header lleva al formulario #pedir', () => {
    ruta.actual = '/servicio-de-taller'
    const cta = {
      label: 'Pedí tu presupuesto',
      accion: 'presupuesto' as const,
      variante: 'primario' as const,
      href: '/presupuesto',
      nuevaPestana: false,
    }
    render(<BotonCta cta={cta} anclaEnB2B />)
    expect(screen.getByRole('link', { name: 'Pedí tu presupuesto' }).getAttribute('href')).toBe(
      '#pedir',
    )
  })
})
