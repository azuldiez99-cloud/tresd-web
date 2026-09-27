import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { FormularioPresupuesto } from '@/components/paginas/presupuesto/FormularioPresupuesto.client'
import { notificarConsulta } from '@/hooks/notificarConsulta'
import { enviarPresupuesto } from '@/lib/forms/acciones'
import { CAMPO_TURNSTILE } from '@/lib/forms/comun'
import { reiniciarLimite } from '@/lib/forms/limite'
import {
  esquemaPresupuesto,
  type EstadoPresupuesto,
  leerFormularioPresupuesto,
  OTRA_CONSULTA,
  OTRO_MUEBLE,
  tipoDeConsulta,
} from '@/lib/forms/presupuesto'
import { notaDeVerificacion, verificarTurnstile } from '@/lib/forms/turnstile'
import { emailAcuse, emailNotificacion, escapar } from '@/lib/emails/consulta'

const { guardar } = vi.hoisted(() => ({ guardar: vi.fn() }))
vi.mock('@/lib/forms/guardar', () => ({
  guardarConsultaPresupuesto: guardar,
  guardarConsultaObra: vi.fn(),
  AdjuntoIlegible: class extends Error {},
}))
vi.mock('@/lib/queries/paginas', () => ({
  getTipologias: async () => [
    { id: 1, nombre: 'Cocinas' },
    { id: 2, nombre: 'Placares' },
  ],
}))
vi.mock('@/lib/queries/globales', () => ({
  getAjustes: async () => ({ textosFormulario: { error: 'No pudimos guardar tu consulta.' } }),
}))
vi.mock('next/headers', () => ({ headers: async () => new Headers() }))
vi.mock('@/lib/env', () => ({
  getEnv: () => ({
    NEXT_PUBLIC_SITE_URL: 'https://tresd.com.ar',
    CONTACT_NOTIFY_EMAIL: 'consultas@tresd.test',
  }),
}))

const INICIAL: EstadoPresupuesto = { estado: 'inicial' }

function formulario(datos: Record<string, string | string[]>) {
  const fd = new FormData()
  for (const [campo, valor] of Object.entries(datos))
    for (const v of [valor].flat()) fd.append(campo, v)
  return fd
}

const VALIDO = {
  necesidades: ['1', OTRO_MUEBLE],
  nombre: 'Laura Gómez',
  telefono: '299 555-0000',
  email: '',
  localidad: 'Plottier',
  mensaje: '',
  consentimiento: 'on',
}

beforeEach(() => {
  guardar.mockReset()
  guardar.mockResolvedValue({ id: 1 })
  reiniciarLimite()
  delete process.env.TURNSTILE_SECRET_KEY
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('esquema del presupuesto (docs/09 §4.1)', () => {
  it('pide qué necesita, nombre, localidad, consentimiento y un medio de contacto', () => {
    const r = esquemaPresupuesto.safeParse(leerFormularioPresupuesto(formulario({})))
    const campos = r.success ? [] : r.error.issues.map((i) => i.path[0])
    expect(campos).toEqual(
      expect.arrayContaining(['necesidades', 'nombre', 'localidad', 'consentimiento', 'telefono']),
    )
  })

  it('"Otra consulta" vuelve obligatorio el mensaje', () => {
    const otra = { ...VALIDO, necesidades: [OTRA_CONSULTA] }
    const sinMensaje = esquemaPresupuesto.safeParse(leerFormularioPresupuesto(formulario(otra)))
    expect(sinMensaje.success ? [] : sinMensaje.error.issues.map((i) => i.path[0])).toEqual([
      'mensaje',
    ])
    const conMensaje = { ...otra, mensaje: 'Busco trabajo como armador.' }
    expect(
      esquemaPresupuesto.safeParse(leerFormularioPresupuesto(formulario(conMensaje))).success,
    ).toBe(true)
  })

  it('tipo de la consulta: "otra" solo si no pidió ningún mueble', () => {
    expect(tipoDeConsulta([OTRA_CONSULTA])).toBe('otra')
    expect(tipoDeConsulta(['1', OTRA_CONSULTA])).toBe('particular')
    expect(tipoDeConsulta([OTRO_MUEBLE])).toBe('particular')
    // Desde la landing de estudios (Paso 5.6), la consulta llega como profesional.
    expect(tipoDeConsulta(['1'], '/arquitectos')).toBe('profesional')
    expect(tipoDeConsulta(['1'], '/arquitectos?utm_source=x')).toBe('profesional')
    expect(tipoDeConsulta([OTRA_CONSULTA], '/arquitectos')).toBe('otra')
    expect(tipoDeConsulta(['1'], '/arquitectos-falsos')).toBe('particular')
  })
})

describe('enviarPresupuesto (server action)', () => {
  it('guarda con origen, UTM y tipologías y saluda por el nombre', async () => {
    const fd = formulario({
      ...VALIDO,
      origen: '/muebles-a-medida/cocinas',
      utm_source: 'instagram',
      utm_campaign: 'otono',
    })
    expect(await enviarPresupuesto(INICIAL, fd)).toEqual({ estado: 'ok', nombre: 'Laura' })
    const [datos, archivos, contexto] = guardar.mock.calls[0]!
    expect(datos).toMatchObject({ nombre: 'Laura Gómez', necesidades: ['1', OTRO_MUEBLE] })
    expect(archivos).toEqual([])
    expect(contexto).toMatchObject({
      origen: '/muebles-a-medida/cocinas',
      utm: { source: 'instagram', campaign: 'otono' },
      nota: null,
    })
  })

  it('con Turnstile configurado: un token rechazado no se guarda', async () => {
    process.env.TURNSTILE_SECRET_KEY = 'secreto'
    vi.stubGlobal('fetch', async () => Response.json({ success: false }))
    const estado = await enviarPresupuesto(
      INICIAL,
      formulario({ ...VALIDO, [CAMPO_TURNSTILE]: 'token-malo' }),
    )
    expect(estado).toMatchObject({ estado: 'error', general: expect.stringContaining('robot') })
    expect(guardar).not.toHaveBeenCalled()
  })

  it('con Turnstile configurado y sin token (sin JS): se guarda con una nota para revisar', async () => {
    process.env.TURNSTILE_SECRET_KEY = 'secreto'
    expect((await enviarPresupuesto(INICIAL, formulario(VALIDO))).estado).toBe('ok')
    expect(guardar.mock.calls[0]![2].nota).toContain('Sin verificación anti-spam')
  })
})

describe('verificación de Turnstile', () => {
  const ok = (success: boolean) => vi.fn(async () => Response.json({ success }))

  it('sin clave está desactivada; con clave verifica el token contra Cloudflare', async () => {
    expect(await verificarTurnstile('t', null, undefined)).toBe('desactivado')
    const pedir = ok(true)
    expect(await verificarTurnstile('t', '1.2.3.4', 's', pedir)).toBe('valido')
    const cuerpo = (pedir.mock.calls[0] as unknown as [string, RequestInit])[1]
      .body as URLSearchParams
    expect(Object.fromEntries(cuerpo)).toEqual({ secret: 's', response: 't', remoteip: '1.2.3.4' })
    expect(await verificarTurnstile('t', null, 's', ok(false))).toBe('rechazado')
  })

  it('sin token o si Cloudflare no responde: sin verificar (se guarda con nota), nunca se pierde', async () => {
    expect(await verificarTurnstile('', null, 's')).toBe('sin-verificar')
    const caido = vi.fn(async () => {
      throw new Error('red')
    })
    expect(await verificarTurnstile('t', null, 's', caido)).toBe('sin-verificar')
    expect(notaDeVerificacion('valido')).toBeNull()
  })
})

describe('emails de la consulta', () => {
  const consulta = {
    id: 42,
    tipo: 'particular',
    nombre: 'Laura <b>Gómez</b>',
    telefono: '299 555-0000',
    email: 'laura@correo.com',
    localidad: 'Plottier',
    necesidades: ['Cocinas', 'Otro mueble'],
    mensaje: 'Cocina en L\ncon isla',
    adjuntos: 2,
    origen: '/muebles-a-medida/cocinas',
    utm: { source: 'instagram', medium: null },
  }

  it('notificación: todos los datos, link al panel, sin HTML inyectado y con texto plano', () => {
    const e = emailNotificacion(consulta, 'https://tresd.com.ar/admin/collections/consultas/42')
    expect(e.asunto).toBe('Nueva consulta: Laura <b>Gómez</b> · Pedido de presupuesto')
    expect(e.html).not.toContain('<b>Gómez</b>')
    expect(e.html).toContain(escapar('<b>Gómez</b>'))
    expect(e.html).toContain('lang="es"')
    expect(e.texto).toContain('Qué necesita: Cocinas, Otro mueble')
    expect(e.texto).toContain('Adjuntos: 2 (en el panel)')
    expect(e.texto).toContain('Campaña: source=instagram')
    expect(e.texto).toContain('https://tresd.com.ar/admin/collections/consultas/42')
    expect(e.texto).not.toContain('Empresa')
  })

  it('acuse: saludo con el primer nombre, texto de Ajustes y WhatsApp', () => {
    const e = emailAcuse(
      { nombre: 'Laura Gómez' },
      {
        asunto: 'Recibimos tu consulta',
        cuerpo: 'Te respondemos a la brevedad.',
        whatsapp: 'https://wa.me/5492995958060',
        firma: 'TRES D Amoblamientos',
      },
    )
    expect(e.texto.split('\n')[0]).toBe('Hola, Laura:')
    expect(e.html).toContain('href="https://wa.me/5492995958060"')
  })
})

describe('hook notificarConsulta', () => {
  const crearPayload = (ajustes: object) => ({
    sendEmail: vi.fn(async (_mensaje: Record<string, unknown>) => undefined),
    find: vi.fn(async () => ({ docs: [{ nombre: 'Cocinas' }] })),
    findGlobal: vi.fn(async ({ slug }: { slug: string }) =>
      slug === 'ajustes'
        ? { nombreSitio: 'TRES D', textosFormulario: ajustes }
        : { whatsapp: { valor: '5492995958060', confirmado: true }, mensajesWhatsApp: {} },
    ),
    logger: { warn: vi.fn(), error: vi.fn() },
  })
  const doc = {
    id: 7,
    tipo: 'particular',
    nombre: 'Laura',
    email: 'laura@correo.com',
    tipologias: [1],
    otroMueble: true,
    adjuntos: [],
  }
  const correr = (payload: ReturnType<typeof crearPayload>, operation = 'create') =>
    notificarConsulta({
      doc,
      operation,
      req: { payload },
    } as unknown as Parameters<typeof notificarConsulta>[0])

  it('al crear: notifica a CONTACT_NOTIFY_EMAIL con reply-to del cliente', async () => {
    const payload = crearPayload({ enviarAcuse: false })
    await correr(payload)
    expect(payload.sendEmail).toHaveBeenCalledOnce()
    expect(payload.sendEmail.mock.calls[0]![0]).toMatchObject({
      to: 'consultas@tresd.test',
      replyTo: 'laura@correo.com',
      text: expect.stringContaining('Cocinas, Otro mueble'),
    })
  })

  it('con el acuse activado y texto cargado, también le escribe al cliente', async () => {
    const payload = crearPayload({ enviarAcuse: true, textoAcuse: 'Gracias.', asuntoAcuse: 'Hola' })
    await correr(payload)
    expect(payload.sendEmail).toHaveBeenCalledTimes(2)
    expect(payload.sendEmail.mock.calls[1]![0]).toMatchObject({
      to: 'laura@correo.com',
      subject: 'Hola',
    })
  })

  it('al editar no manda nada, y un envío que falla no rompe la consulta', async () => {
    const payload = crearPayload({ enviarAcuse: false })
    await correr(payload, 'update')
    expect(payload.sendEmail).not.toHaveBeenCalled()
    payload.sendEmail.mockRejectedValueOnce(new Error('smtp caído'))
    await expect(correr(payload)).resolves.toBe(doc)
    expect(payload.logger.error).toHaveBeenCalled()
  })
})

describe('FormularioPresupuesto (componente)', () => {
  const props = {
    accion: enviarPresupuesto,
    tipologias: [
      { id: 1, nombre: 'Cocinas' },
      { id: 2, nombre: 'Placares' },
    ],
    preseleccion: ['1'],
    textos: { exito: 'Recibimos tu consulta, {nombre}.', queSigue: null, error: null },
    whatsapp: 'https://wa.me/5492995958060',
    privacidad: '/politica-de-privacidad',
    origen: '/presupuesto',
  }

  it('precarga la tipología de la URL y suma "Otro mueble" y "Otra consulta"', () => {
    render(<FormularioPresupuesto {...props} />)
    expect((screen.getByRole('checkbox', { name: 'Cocinas' }) as HTMLInputElement).checked).toBe(
      true,
    )
    expect(screen.getByRole('checkbox', { name: 'Otro mueble' })).toBeTruthy()
    expect(screen.getByRole('checkbox', { name: 'Otra consulta' })).toBeTruthy()
    expect(screen.getByRole('link', { name: /Escribinos por acá/ }).getAttribute('href')).toBe(
      props.whatsapp,
    )
  })

  it('"Otra consulta" sin mensaje: marca el mensaje y no envía', async () => {
    render(<FormularioPresupuesto {...props} preseleccion={[]} />)
    fireEvent.focusIn(screen.getByLabelText('Nombre'))
    await vi.dynamicImportSettled()
    fireEvent.click(screen.getByRole('checkbox', { name: 'Otra consulta' }))
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Laura' } })
    fireEvent.change(screen.getByLabelText('Teléfono o WhatsApp'), { target: { value: '299' } })
    fireEvent.change(screen.getByLabelText('Localidad'), { target: { value: 'Plottier' } })
    fireEvent.click(screen.getByRole('checkbox', { name: /Acepto que TRES D/ }))
    fireEvent.submit(screen.getByRole('button', { name: 'Enviar consulta' }).closest('form')!)
    const mensaje = screen.getByLabelText(/Contanos brevemente/)
    expect(mensaje.getAttribute('aria-invalid')).toBe('true')
    expect(document.activeElement).toBe(mensaje)
    expect(guardar).not.toHaveBeenCalled()
  })
})
