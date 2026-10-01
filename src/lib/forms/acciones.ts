'use server'

import { headers } from 'next/headers'
import type { z } from 'zod'

import { getAjustes } from '@/lib/queries/globales'
import { getTipologias } from '@/lib/queries/paginas'
import { UI } from '@/lib/ui-strings'

import {
  adjuntosValidos,
  archivosDelFormulario,
  CAMPO_TRAMPA,
  CAMPO_TURNSTILE,
  erroresPorCampo,
  type EstadoFormulario,
  leerUtm,
  primerNombre,
  texto,
  type Utm,
  type Valores,
} from './comun'
import {
  AdjuntoIlegible,
  guardarConsultaObra,
  guardarConsultaPresupuesto,
  guardarConsultaTaller,
} from './guardar'
import { registrarEnvio } from './limite'
import { esquemaObra, type EstadoFormulario as EstadoObra, leerFormularioObra } from './obra'
import {
  esquemaPresupuesto,
  type EstadoPresupuesto,
  leerFormularioPresupuesto,
} from './presupuesto'
import { esquemaTaller, type EstadoTaller, leerFormularioTaller } from './taller'
import { notaDeVerificacion, verificarTurnstile } from './turnstile'

type Guardar<D> = (
  datos: D,
  archivos: File[],
  contexto: {
    origen: string
    tipologias: { id: number; nombre: string }[]
    utm: Utm
    nota: string | null
  },
) => Promise<unknown>

/**
 * Recorrido común de los formularios (docs/05 §6): trampa → validación → verificación
 * anti-spam → límite de envíos → guardado (los emails salen del hook de Consultas). Funciona sin
 * JS: el formulario lo llama con un POST normal y la página vuelve con este estado.
 */
async function procesar<V extends Valores, D extends { nombre: string }>(
  fd: FormData,
  valores: V,
  esquema: z.ZodType<D>,
  guardar: Guardar<D>,
): Promise<EstadoFormulario<V>> {
  // Un bot que completa la trampa recibe un "ok" y no se guarda nada.
  if (texto(fd, CAMPO_TRAMPA).trim() !== '') return { estado: 'ok', nombre: '' }

  const resultado = esquema.safeParse(valores)
  const archivos = archivosDelFormulario(fd)
  const errores = resultado.success ? {} : erroresPorCampo(resultado.error)
  if (!adjuntosValidos(archivos)) errores.adjuntos = UI.formulario.errores.archivos
  if (!resultado.success || Object.keys(errores).length > 0)
    return { estado: 'error', errores, valores }

  const cabeceras = await headers()
  const ip = cabeceras.get('x-forwarded-for')?.split(',')[0]?.trim() || null

  const verificacion = await verificarTurnstile(
    texto(fd, CAMPO_TURNSTILE),
    ip,
    // Opcional (PH-041): sin clave no hay verificación. Se lee directo: la validación completa del
    // entorno (getEnv) exige variables que esta acción no usa.
    process.env.TURNSTILE_SECRET_KEY || undefined,
  )
  if (verificacion === 'rechazado')
    return { estado: 'error', errores: {}, valores, general: UI.formulario.errores.verificacion }

  // Límite por conexión: cuenta solo envíos válidos. En `next dev` no se aplica, para poder probar
  // los formularios una y otra vez (la lógica tiene pruebas unitarias).
  if (process.env.NODE_ENV !== 'development' && !registrarEnvio(ip ?? 'local'))
    return { estado: 'error', errores: {}, valores, general: UI.formulario.errores.limite }

  try {
    const tipologias = (await getTipologias()).map((t) => ({ id: t.id, nombre: t.nombre }))
    await guardar(resultado.data, archivos, {
      origen: texto(fd, 'origen').slice(0, 200),
      tipologias,
      utm: leerUtm(fd),
      nota: notaDeVerificacion(verificacion),
    })
  } catch (e) {
    if (e instanceof AdjuntoIlegible)
      return {
        estado: 'error',
        errores: {
          adjuntos: UI.formulario.errores.adjuntoIlegible.replace('{archivo}', e.archivo),
        },
        valores,
      }
    // Sin datos personales en el log (docs/04 §10).
    console.error('No se pudo guardar la consulta:', e instanceof Error ? e.message : e)
    const ajustes = await getAjustes()
    return {
      estado: 'error',
      errores: {},
      valores,
      general: ajustes.textosFormulario?.error ?? '',
    }
  }
  return { estado: 'ok', nombre: primerNombre(resultado.data.nombre) }
}

/** Formulario de obra de /constructoras (docs/09 §4.2). */
export async function enviarConsultaObra(_anterior: EstadoObra, fd: FormData): Promise<EstadoObra> {
  return procesar(fd, leerFormularioObra(fd), esquemaObra, guardarConsultaObra)
}

/** Formulario general de /presupuesto (docs/09 §4.1). */
export async function enviarPresupuesto(
  _anterior: EstadoPresupuesto,
  fd: FormData,
): Promise<EstadoPresupuesto> {
  return procesar(fd, leerFormularioPresupuesto(fd), esquemaPresupuesto, guardarConsultaPresupuesto)
}

/** Formulario del servicio de taller (`/servicio-de-taller#pedir`, D-050). */
export async function enviarConsultaTaller(
  _anterior: EstadoTaller,
  fd: FormData,
): Promise<EstadoTaller> {
  return procesar(fd, leerFormularioTaller(fd), esquemaTaller, guardarConsultaTaller)
}
