import { z } from 'zod'

import { UI } from '@/lib/ui-strings'

/**
 * Formulario B2B de /constructoras (docs/09 §4.2). El mismo esquema valida en el navegador (aviso
 * inmediato) y en el servidor (fuente de verdad, docs/04 §7).
 */

/** Etapas de la obra: opciones del formulario y del CMS (una sola fuente). */
export const ETAPAS_OBRA = [
  { label: 'Proyecto', value: 'proyecto' },
  { label: 'En construcción', value: 'construccion' },
  { label: 'Terminación', value: 'terminacion' },
] as const

const E = UI.formulario.errores

export const esquemaObra = z
  .object({
    empresa: z.string().trim().min(1, E.empresa).max(120),
    nombre: z.string().trim().min(2, E.nombre).max(120),
    telefono: z.string().trim().max(40),
    email: z.union([z.literal(''), z.email(E.email).max(160)]),
    localidad: z.string().trim().max(120),
    unidades: z.coerce
      .number({ error: E.unidades })
      .int(E.unidades)
      .min(1, E.unidades)
      .max(100000, E.unidades),
    tipologias: z.array(z.string().max(80)).max(20),
    etapa: z.union([z.literal(''), z.enum(ETAPAS_OBRA.map((e) => e.value))]),
    fecha: z.string().trim().max(80),
    mensaje: z.string().trim().max(3000),
    consentimiento: z.literal('on', { error: E.consentimiento }),
  })
  // `when`: se evalúa aunque otros campos tengan errores, así la persona ve todo de una vez.
  .refine((d) => String(d.telefono ?? '').trim() !== '' || String(d.email ?? '').trim() !== '', {
    path: ['telefono'],
    message: E.contacto,
    when: () => true,
  })

export type DatosObra = z.infer<typeof esquemaObra>

/** Lo que la persona escribió, para devolverlo si hay errores (no se pierde nada). */
export type ValoresObra = Record<keyof DatosObra, string | string[]>

const texto = (fd: FormData, campo: string) => {
  const v = fd.get(campo)
  return typeof v === 'string' ? v : ''
}

export function leerFormularioObra(fd: FormData): ValoresObra {
  return {
    empresa: texto(fd, 'empresa'),
    nombre: texto(fd, 'nombre'),
    telefono: texto(fd, 'telefono'),
    email: texto(fd, 'email').trim(),
    localidad: texto(fd, 'localidad'),
    unidades: texto(fd, 'unidades'),
    tipologias: fd.getAll('tipologias').filter((v): v is string => typeof v === 'string'),
    etapa: texto(fd, 'etapa'),
    fecha: texto(fd, 'fecha'),
    mensaje: texto(fd, 'mensaje'),
    consentimiento: texto(fd, 'consentimiento'),
  }
}

/** Primer error de cada campo, listo para mostrar junto al campo. */
export function erroresPorCampo(error: z.ZodError): Record<string, string> {
  const errores: Record<string, string> = {}
  for (const issue of error.issues) {
    const campo = String(issue.path[0] ?? '')
    if (campo && !errores[campo]) errores[campo] = issue.message
  }
  return errores
}

export type EstadoFormulario =
  | { estado: 'inicial' }
  | { estado: 'ok'; nombre: string }
  | {
      estado: 'error'
      errores: Record<string, string>
      valores: ValoresObra
      /** Error que no es de un campo (servidor, límite de envíos). */
      general?: string
    }

/** Campo trampa (honeypot): una persona no lo ve ni lo completa. */
export const CAMPO_TRAMPA = 'sitio_web'

// ── Adjuntos (docs/09 §4.2): opcionales, validados antes de guardar nada. ──

export const ADJUNTOS = {
  maximo: 5,
  bytes: 10 * 1024 * 1024,
  extensiones: ['.pdf', '.jpg', '.jpeg', '.png', '.dwg'],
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
