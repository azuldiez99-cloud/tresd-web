import { z } from 'zod'

import { UI } from '@/lib/ui-strings'

import { type EstadoFormulario as EstadoComun, lista, texto } from './comun'
import { ENTREGAS_TALLER, MAX_PLACAS_TALLER, TRABAJOS_TALLER } from './opciones'

/**
 * Formulario del servicio de taller (`/servicio-de-taller#pedir`, D-050): corte, pegado de canto,
 * CNC y perforado de un despiece, con placas del catálogo. El mismo esquema valida en el navegador
 * y en el servidor (docs/04 §7).
 */

const E = UI.formulario.errores

export const esquemaTaller = z
  .object({
    // Ids de placas publicadas; el guardado descarta los que no lo son.
    placas: z.array(z.string().regex(/^\d+$/, E.placas)).max(MAX_PLACAS_TALLER, E.placas),
    cantidadPlacas: z.union([
      z.literal(''),
      z.coerce
        .number({ error: E.cantidadPlacas })
        .int(E.cantidadPlacas)
        .min(1, E.cantidadPlacas)
        .max(10000, E.cantidadPlacas),
    ]),
    trabajos: z.array(z.enum(TRABAJOS_TALLER.map((t) => t.value))).max(TRABAJOS_TALLER.length),
    entrega: z.union([z.literal(''), z.enum(ENTREGAS_TALLER.map((e) => e.value))]),
    plazo: z.string().trim().max(80),
    mensaje: z.string().trim().max(3000),
    nombre: z.string().trim().min(2, E.nombre).max(120),
    empresa: z.string().trim().max(120),
    telefono: z.string().trim().max(40),
    email: z.union([z.literal(''), z.email(E.email).max(160)]),
    localidad: z.string().trim().max(120),
    consentimiento: z.literal('on', { error: E.consentimiento }),
  })
  // `when`: se evalúa aunque otros campos tengan errores, así la persona ve todo de una vez.
  .refine((d) => String(d.telefono ?? '').trim() !== '' || String(d.email ?? '').trim() !== '', {
    path: ['telefono'],
    message: E.contacto,
    when: () => true,
  })

export type DatosTaller = z.infer<typeof esquemaTaller>
export type ValoresTaller = Record<keyof DatosTaller, string | string[]>
export type EstadoTaller = EstadoComun<ValoresTaller>

export function leerFormularioTaller(fd: FormData): ValoresTaller {
  return {
    // Las filas de placa sin elegir llegan vacías.
    placas: [...new Set(lista(fd, 'placas').filter(Boolean))],
    cantidadPlacas: texto(fd, 'cantidadPlacas').trim(),
    trabajos: lista(fd, 'trabajos'),
    entrega: texto(fd, 'entrega'),
    plazo: texto(fd, 'plazo'),
    mensaje: texto(fd, 'mensaje'),
    nombre: texto(fd, 'nombre'),
    empresa: texto(fd, 'empresa'),
    telefono: texto(fd, 'telefono'),
    email: texto(fd, 'email').trim(),
    localidad: texto(fd, 'localidad'),
    consentimiento: texto(fd, 'consentimiento'),
  }
}
