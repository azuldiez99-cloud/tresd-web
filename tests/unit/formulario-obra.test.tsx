import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { FormularioObra } from '@/components/sections/FormularioObra/Formulario.client'
import { enviarConsultaObra } from '@/lib/forms/acciones'
import { registrarEnvio, reiniciarLimite } from '@/lib/forms/limite'
import {
  adjuntosValidos,
  CAMPO_TRAMPA,
  esquemaObra,
  type EstadoFormulario,
  leerFormularioObra,
} from '@/lib/forms/obra'

const { guardar, AdjuntoIlegible } = vi.hoisted(() => ({
  guardar: vi.fn(),
  AdjuntoIlegible: class extends Error {
    constructor(public archivo: string) {
      super(archivo)
    }
  },
}))
vi.mock('@/lib/forms/guardar', () => ({ guardarConsultaObra: guardar, AdjuntoIlegible }))
vi.mock('@/lib/queries/paginas', () => ({
  getTipologias: async () => [
    { id: 1, nombre: 'Cocinas' },
    { id: 3, nombre: 'Baños y vanitorys' },
  ],
}))
vi.mock('@/lib/queries/globales', () => ({
  getAjustes: async () => ({ textosFormulario: { error: 'No pudimos guardar tu consulta.' } }),
}))
vi.mock('next/headers', () => ({ headers: async () => new Headers() }))

const INICIAL: EstadoFormulario = { estado: 'inicial' }

function formulario(datos: Record<string, string | string[]>) {
  const fd = new FormData()
  for (const [campo, valor] of Object.entries(datos))
    for (const v of [valor].flat()) fd.append(campo, v)
  return fd
}

const VALIDO = {
  empresa: 'Constructora del Sur',
  nombre: 'Ana Pérez, compras',
  telefono: '299 555-0000',
  email: '',
  localidad: 'Neuquén',
  unidades: '40',
  tipologias: ['1', '3'],
  etapa: 'construccion',
  fecha: 'marzo de 2027',
  mensaje: '',
  consentimiento: 'on',
}

beforeEach(() => {
  guardar.mockReset()
  guardar.mockResolvedValue({ id: 1 })
  reiniciarLimite()
})

afterEach(cleanup)

describe('esquema del formulario de obra', () => {
  it('acepta un envío completo y convierte las unidades a número', () => {
    const r = esquemaObra.safeParse(leerFormularioObra(formulario(VALIDO)))
    expect(r.success && r.data.unidades).toBe(40)
  })

  it('pide empresa, nombre, unidades, consentimiento y al menos un medio de contacto', () => {
    const r = esquemaObra.safeParse(leerFormularioObra(formulario({ unidades: 'muchas' })))
    expect(r.success).toBe(false)
    const campos = r.success ? [] : r.error.issues.map((i) => i.path[0])
    expect(campos).toEqual(
      expect.arrayContaining(['empresa', 'nombre', 'unidades', 'consentimiento', 'telefono']),
    )
  })

  it('email opcional, pero si viene tiene que ser válido', () => {
    const conEmail = { ...VALIDO, telefono: '', email: 'ana@constructora' }
    expect(esquemaObra.safeParse(leerFormularioObra(formulario(conEmail))).success).toBe(false)
    const bien = { ...conEmail, email: 'ana@constructora.com.ar' }
    expect(esquemaObra.safeParse(leerFormularioObra(formulario(bien))).success).toBe(true)
  })

  it('adjuntos: hasta 5, de 10 MB, PDF/JPG/PNG/DWG', () => {
    const archivo = (nombre: string, bytes = 10) => new File([new Uint8Array(bytes)], nombre)
    expect(adjuntosValidos([archivo('planta.pdf'), archivo('corte.DWG')])).toBe(true)
    expect(adjuntosValidos([archivo('virus.exe')])).toBe(false)
    expect(adjuntosValidos(Array.from({ length: 6 }, (_, i) => archivo(`p${i}.pdf`)))).toBe(false)
    expect(adjuntosValidos([archivo('enorme.pdf', 10 * 1024 * 1024 + 1)])).toBe(false)
  })

  it('límite por conexión: 5 envíos cada 10 minutos', () => {
    const t = 1_000_000
    for (let i = 0; i < 5; i++) expect(registrarEnvio('1.2.3.4', t + i)).toBe(true)
    expect(registrarEnvio('1.2.3.4', t + 10)).toBe(false)
    expect(registrarEnvio('5.6.7.8', t + 10)).toBe(true)
    expect(registrarEnvio('1.2.3.4', t + 10 * 60 * 1000 + 1)).toBe(true)
  })
})

describe('enviarConsultaObra (server action)', () => {
  it('guarda un envío válido con las tipologías elegidas y el origen, y saluda por el nombre', async () => {
    const fd = formulario({ ...VALIDO, origen: '/constructoras' })
    const estado = await enviarConsultaObra(INICIAL, fd)
    expect(estado).toEqual({ estado: 'ok', nombre: 'Ana' })
    expect(guardar).toHaveBeenCalledOnce()
    const [datos, archivos, opciones] = guardar.mock.calls[0]!
    expect(datos).toMatchObject({ empresa: 'Constructora del Sur', unidades: 40 })
    expect(archivos).toEqual([])
    expect(opciones.origen).toBe('/constructoras')
  })

  it('con errores devuelve cada campo y lo escrito, sin guardar', async () => {
    const estado = await enviarConsultaObra(INICIAL, formulario({ ...VALIDO, empresa: '' }))
    expect(estado.estado).toBe('error')
    if (estado.estado !== 'error') return
    expect(Object.keys(estado.errores)).toEqual(['empresa'])
    expect(estado.valores.nombre).toBe('Ana Pérez, compras')
    expect(guardar).not.toHaveBeenCalled()
  })

  it('un bot que completa la trampa ve "ok" y no se guarda nada', async () => {
    const estado = await enviarConsultaObra(
      INICIAL,
      formulario({ ...VALIDO, [CAMPO_TRAMPA]: 'https://spam.example' }),
    )
    expect(estado.estado).toBe('ok')
    expect(guardar).not.toHaveBeenCalled()
  })

  it('un adjunto ilegible se marca en su campo, con el nombre del archivo', async () => {
    guardar.mockRejectedValue(new AdjuntoIlegible('planta.pdf'))
    const estado = await enviarConsultaObra(INICIAL, formulario(VALIDO))
    expect(estado.estado).toBe('error')
    if (estado.estado !== 'error') return
    expect(estado.errores.adjuntos).toContain('«planta.pdf»')
    expect(estado.general).toBeUndefined()
  })

  it('si falla el guardado, error general de Ajustes y lo escrito se conserva', async () => {
    guardar.mockRejectedValue(new Error('base caída'))
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
    const estado = await enviarConsultaObra(INICIAL, formulario(VALIDO))
    expect(estado).toMatchObject({
      estado: 'error',
      general: 'No pudimos guardar tu consulta.',
      valores: { empresa: 'Constructora del Sur' },
    })
  })
})

describe('FormularioObra (componente)', () => {
  const props = {
    accion: enviarConsultaObra,
    tipologias: [
      { id: 1, nombre: 'Cocinas' },
      { id: 2, nombre: 'Placares' },
    ],
    textos: { exito: 'Recibimos tu consulta, {nombre}.', queSigue: null, error: null },
    whatsapp: null,
    privacidad: '/politica-de-privacidad',
    origen: '/constructoras',
  }

  it('cada campo tiene su label visible y las tipologías son casillas', () => {
    render(<FormularioObra {...props} />)
    for (const rotulo of ['Empresa', 'Nombre y cargo', 'Teléfono o WhatsApp', 'Email'])
      expect(screen.getByLabelText(rotulo)).toBeTruthy()
    expect(screen.getByRole('checkbox', { name: 'Cocinas' })).toBeTruthy()
    expect(screen.getByRole('radio', { name: 'En construcción' })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'política de privacidad' }).getAttribute('href')).toBe(
      '/politica-de-privacidad',
    )
  })

  it('al enviar incompleto marca los errores y lleva el foco al primero, sin enviar', async () => {
    render(<FormularioObra {...props} />)
    // La validación llega cuando la persona entra al formulario (D-041).
    fireEvent.focusIn(screen.getByLabelText('Empresa'))
    await vi.dynamicImportSettled()
    fireEvent.submit(screen.getByRole('button', { name: 'Enviar consulta' }).closest('form')!)
    const empresa = screen.getByLabelText('Empresa')
    expect(empresa.getAttribute('aria-invalid')).toBe('true')
    expect(document.activeElement).toBe(empresa)
    expect(screen.getByText('Contanos el nombre de la empresa.').id).toBe('empresa-error')
    expect(empresa.getAttribute('aria-describedby')).toContain('empresa-error')
    expect(guardar).not.toHaveBeenCalled()
  })

  it('si se envía antes de que llegue la validación, el envío sigue y valida el servidor', async () => {
    render(<FormularioObra {...props} />)
    fireEvent.submit(screen.getByRole('button', { name: 'Enviar consulta' }).closest('form')!)
    // Los errores llegan igual, desde el server action (como sin JavaScript).
    await waitFor(() =>
      expect(screen.getByLabelText('Empresa').getAttribute('aria-invalid')).toBe('true'),
    )
    expect(guardar).not.toHaveBeenCalled()
  })
})
