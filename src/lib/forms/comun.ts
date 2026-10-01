import type { z } from 'zod'

// Piezas comunes de los formularios del sitio (docs/09 §4): presupuesto, obra y taller (D-050).

/** Lo que la persona escribió, para devolverlo si hay errores (no se pierde nada). */
export type Valores = Record<string, string | string[]>

export type EstadoFormulario<V extends Valores = Valores> =
  | { estado: 'inicial' }
  | { estado: 'ok'; nombre: string }
  | {
      estado: 'error'
      errores: Record<string, string>
      valores: V
      /** Error que no es de un campo (servidor, límite de envíos, verificación anti-spam). */
      general?: string
    }

export const texto = (fd: FormData, campo: string) => {
  const v = fd.get(campo)
  return typeof v === 'string' ? v : ''
}

export const lista = (fd: FormData, campo: string) =>
  fd.getAll(campo).filter((v): v is string => typeof v === 'string')

/** Primer error de cada campo, listo para mostrar junto al campo. */
export function erroresPorCampo(error: z.ZodError): Record<string, string> {
  const errores: Record<string, string> = {}
  for (const issue of error.issues) {
    const campo = String(issue.path[0] ?? '')
    if (campo && !errores[campo]) errores[campo] = issue.message
  }
  return errores
}

/** Campo trampa (honeypot): una persona no lo ve ni lo completa. */
export const CAMPO_TRAMPA = 'sitio_web'

/** Token del widget de Cloudflare Turnstile (lo agrega el propio widget al formulario). */
export const CAMPO_TURNSTILE = 'cf-turnstile-response'

/** Primer nombre, para el saludo del éxito. */
export const primerNombre = (nombre: string) => nombre.trim().split(/\s+/)[0] ?? ''

// ── Adjuntos (docs/09 §4): opcionales, validados antes de guardar nada. ──

export const ADJUNTOS = {
  maximo: 5,
  bytes: 10 * 1024 * 1024,
  // Planos y fotos; DXF, Excel y CSV para los despieces del servicio de taller (D-050).
  extensiones: ['.pdf', '.jpg', '.jpeg', '.png', '.dwg', '.dxf', '.xls', '.xlsx', '.csv'],
} as const

export const ACEPTA_ADJUNTOS = ADJUNTOS.extensiones.join(',')

export function archivosDelFormulario(fd: FormData): File[] {
  return fd
    .getAll('adjuntos')
    .filter((f): f is File => typeof f === 'object' && f !== null && 'size' in f && f.size > 0)
}

export function adjuntosValidos(archivos: File[]): boolean {
  if (archivos.length > ADJUNTOS.maximo) return false
  return archivos.every((f) => {
    const nombre = f.name.toLowerCase()
    return f.size <= ADJUNTOS.bytes && ADJUNTOS.extensiones.some((ext) => nombre.endsWith(ext))
  })
}

// ── Campaña (docs/09 §6): UTM de la URL de llegada, en campos ocultos. ──

export const CAMPOS_UTM = ['source', 'medium', 'campaign', 'term', 'content'] as const
export type Utm = Partial<Record<(typeof CAMPOS_UTM)[number], string>>

export function leerUtm(fd: FormData): Utm {
  const utm: Utm = {}
  for (const c of CAMPOS_UTM) {
    const v = texto(fd, `utm_${c}`).trim().slice(0, 120)
    if (v) utm[c] = v
  }
  return utm
}
