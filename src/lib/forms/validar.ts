import { adjuntosValidos, archivosDelFormulario, erroresPorCampo } from './comun'
import { esquemaObra, leerFormularioObra } from './obra'
import { esquemaPresupuesto, leerFormularioPresupuesto } from './presupuesto'
import { esquemaTaller, leerFormularioTaller } from './taller'
import { UI } from '@/lib/ui-strings'

/**
 * Validación en el navegador con los mismos esquemas del servidor. Los formularios cargan este
 * módulo (y zod) con import() recién cuando alguien los usa: no viaja con la página (D-041).
 * Devuelve los errores por campo; vacío si está todo bien.
 */
function validar(errores: Record<string, string>, fd: FormData): Record<string, string> {
  if (!adjuntosValidos(archivosDelFormulario(fd))) errores.adjuntos = UI.formulario.errores.archivos
  return errores
}

export function validarObra(fd: FormData): Record<string, string> {
  const r = esquemaObra.safeParse(leerFormularioObra(fd))
  return validar(r.success ? {} : erroresPorCampo(r.error), fd)
}

export function validarPresupuesto(fd: FormData): Record<string, string> {
  const r = esquemaPresupuesto.safeParse(leerFormularioPresupuesto(fd))
  return validar(r.success ? {} : erroresPorCampo(r.error), fd)
}

export function validarTaller(fd: FormData): Record<string, string> {
  const r = esquemaTaller.safeParse(leerFormularioTaller(fd))
  return validar(r.success ? {} : erroresPorCampo(r.error), fd)
}
