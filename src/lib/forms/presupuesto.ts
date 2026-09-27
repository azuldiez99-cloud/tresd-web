import { z } from 'zod'

import { UI } from '@/lib/ui-strings'

import { type EstadoFormulario as EstadoComun, lista, texto } from './comun'

/**
 * Formulario general de /presupuesto (docs/09 §4.1, D-022): el único para particulares, también
 * para lo que no es un presupuesto ("Otra consulta"). El mismo esquema valida en el navegador y en
 * el servidor (docs/04 §7).
 */

import { OTRA_CONSULTA } from './opciones'

export { OTRA_CONSULTA, OTRO_MUEBLE } from './opciones'

const E = UI.formulario.errores

export const esquemaPresupuesto = z
  .object({
    necesidades: z.array(z.string().max(80)).min(1, E.necesidad).max(20),
    nombre: z.string().trim().min(2, E.nombre).max(120),
    telefono: z.string().trim().max(40),
    email: z.union([z.literal(''), z.email(E.email).max(160)]),
    localidad: z.string().trim().min(2, E.localidad).max(120),
    mensaje: z.string().trim().max(3000),
    consentimiento: z.literal('on', { error: E.consentimiento }),
  })
  // `when`: se evalúan aunque otros campos tengan errores, así la persona ve todo de una vez.
  .refine((d) => String(d.telefono ?? '').trim() !== '' || String(d.email ?? '').trim() !== '', {
    path: ['telefono'],
    message: E.contacto,
    when: () => true,
  })
  // "Otra consulta" no tiene tipología: sin el mensaje no sabríamos qué responder.
  .refine(
    (d) =>
      !(d.necesidades ?? []).includes(OTRA_CONSULTA) || String(d.mensaje ?? '').trim().length > 0,
    { path: ['mensaje'], message: E.mensajeOtra, when: () => true },
  )

export type DatosPresupuesto = z.infer<typeof esquemaPresupuesto>
export type ValoresPresupuesto = Record<keyof DatosPresupuesto, string | string[]>
export type EstadoPresupuesto = EstadoComun<ValoresPresupuesto>

export function leerFormularioPresupuesto(fd: FormData): ValoresPresupuesto {
  return {
    necesidades: lista(fd, 'necesidades'),
    nombre: texto(fd, 'nombre'),
    telefono: texto(fd, 'telefono'),
    email: texto(fd, 'email').trim(),
    localidad: texto(fd, 'localidad'),
    mensaje: texto(fd, 'mensaje'),
    consentimiento: texto(fd, 'consentimiento'),
  }
}

/** Páginas para profesionales (Paso 5.6): lo que se pide desde ahí llega como "Profesional / estudio". */
export const ORIGENES_PROFESIONALES = ['/arquitectos']

/**
 * Tipo de la consulta en el CMS: "otra" solo si no pidió ningún mueble; "profesional" si llegó
 * desde una página para estudios (el origen es la ruta desde la que se abrió el formulario).
 */
export function tipoDeConsulta(
  necesidades: string[],
  origen = '',
): 'particular' | 'profesional' | 'otra' {
  if (necesidades.length > 0 && necesidades.every((n) => n === OTRA_CONSULTA)) return 'otra'
  const ruta = origen.split(/[?#]/)[0] ?? ''
  return ORIGENES_PROFESIONALES.some((o) => ruta === o || ruta.startsWith(`${o}/`))
    ? 'profesional'
    : 'particular'
}
