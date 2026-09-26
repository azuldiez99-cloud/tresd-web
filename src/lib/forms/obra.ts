import { z } from 'zod'

import { UI } from '@/lib/ui-strings'

import { type EstadoFormulario as EstadoComun, lista, texto } from './comun'

// Lo común de los formularios vive en comun.ts; se reexporta lo que ya usaban el formulario y las pruebas.
export {
  ACEPTA_ADJUNTOS,
  ADJUNTOS,
  adjuntosValidos,
  archivosDelFormulario,
  CAMPO_TRAMPA,
  erroresPorCampo,
} from './comun'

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

export function leerFormularioObra(fd: FormData): ValoresObra {
  return {
    empresa: texto(fd, 'empresa'),
    nombre: texto(fd, 'nombre'),
    telefono: texto(fd, 'telefono'),
    email: texto(fd, 'email').trim(),
    localidad: texto(fd, 'localidad'),
    unidades: texto(fd, 'unidades'),
    tipologias: lista(fd, 'tipologias'),
    etapa: texto(fd, 'etapa'),
    fecha: texto(fd, 'fecha'),
    mensaje: texto(fd, 'mensaje'),
    consentimiento: texto(fd, 'consentimiento'),
  }
}

export type EstadoFormulario = EstadoComun<ValoresObra>
