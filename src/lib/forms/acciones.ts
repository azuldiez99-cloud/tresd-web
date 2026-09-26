'use server'

import { headers } from 'next/headers'

import { getAjustes } from '@/lib/queries/globales'
import { getTipologias } from '@/lib/queries/paginas'
import { UI } from '@/lib/ui-strings'

import { AdjuntoIlegible, guardarConsultaObra } from './guardar'
import { registrarEnvio } from './limite'
import {
  adjuntosValidos,
  archivosDelFormulario,
  erroresPorCampo,
  esquemaObra,
  CAMPO_TRAMPA,
  type EstadoFormulario,
  leerFormularioObra,
} from './obra'

/**
 * Envío del formulario de obra (docs/05 §6, docs/09 §4.2). Funciona sin JS: el formulario lo llama
 * con un POST normal y la página vuelve con este estado.
 */
export async function enviarConsultaObra(
  _anterior: EstadoFormulario,
  fd: FormData,
): Promise<EstadoFormulario> {
  const valores = leerFormularioObra(fd)

  // Un bot que completa la trampa recibe un "ok" y no se guarda nada.
  if (String(fd.get(CAMPO_TRAMPA) ?? '').trim() !== '') return { estado: 'ok', nombre: '' }

  const resultado = esquemaObra.safeParse(valores)
  const archivos = archivosDelFormulario(fd)
  const errores = resultado.success ? {} : erroresPorCampo(resultado.error)
  if (!adjuntosValidos(archivos)) errores.adjuntos = UI.formulario.errores.archivos
  if (!resultado.success || Object.keys(errores).length > 0)
    return { estado: 'error', errores, valores }

  // Límite por conexión: cuenta solo envíos válidos (los que se guardan). En `next dev` no se
  // aplica, para poder probar el formulario una y otra vez (la lógica tiene pruebas unitarias).
  if (process.env.NODE_ENV !== 'development') {
    const cabeceras = await headers()
    const ip = cabeceras.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
    if (!registrarEnvio(ip))
      return { estado: 'error', errores: {}, valores, general: UI.formulario.errores.limite }
  }

  try {
    const tipologias = (await getTipologias()).map((t) => ({ id: t.id, nombre: t.nombre }))
    const origen = String(fd.get('origen') ?? '').slice(0, 200)
    await guardarConsultaObra(resultado.data, archivos, { origen, tipologias })
  } catch (e) {
    if (e instanceof AdjuntoIlegible)
      return {
        estado: 'error',
        errores: {
          adjuntos: UI.formulario.errores.adjuntoIlegible.replace('{archivo}', e.archivo),
        },
        valores,
      }
    console.error('No se pudo guardar la consulta de obra', e)
    const ajustes = await getAjustes()
    return {
      estado: 'error',
      errores: {},
      valores,
      general: ajustes.textosFormulario?.error ?? '',
    }
  }
  return { estado: 'ok', nombre: resultado.data.nombre.split(' ')[0] ?? '' }
}
