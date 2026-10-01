import config from '@payload-config'
import { getPayload, type Payload } from 'payload'

import type { Utm } from './comun'
import type { DatosObra } from './obra'
import { type DatosPresupuesto, OTRO_MUEBLE, tipoDeConsulta } from './presupuesto'
import type { DatosTaller } from './taller'

type Tipologia = { id: number; nombre: string }

/** Lo que acompaña a toda consulta: de dónde vino, la campaña y una nota interna opcional. */
type Contexto = { origen: string; tipologias: Tipologia[]; utm?: Utm; nota?: string | null }

/** Un archivo que no se pudo guardar (dañado o con otro formato del que dice su extensión). */
export class AdjuntoIlegible extends Error {
  constructor(public archivo: string) {
    super(`Adjunto ilegible: ${archivo}`)
  }
}

/**
 * Sube los adjuntos a la colección privada. Si uno falla, borra los que ya había subido (sin
 * consulta no quedan archivos sueltos) y avisa cuál fue.
 */
async function guardarAdjuntos(payload: Payload, archivos: File[]): Promise<number[]> {
  const ids: number[] = []
  for (const archivo of archivos) {
    try {
      const doc = await payload.create({
        collection: 'adjuntosConsultas',
        overrideAccess: true,
        data: {},
        file: {
          data: Buffer.from(await archivo.arrayBuffer()),
          mimetype: archivo.type || 'application/octet-stream',
          name: archivo.name,
          size: archivo.size,
        },
      })
      ids.push(doc.id)
    } catch {
      for (const id of ids)
        await payload.delete({ collection: 'adjuntosConsultas', id, overrideAccess: true })
      throw new AdjuntoIlegible(archivo.name)
    }
  }
  return ids
}

const elegidas = (tipologias: Tipologia[], ids: string[]) =>
  tipologias.filter((t) => ids.includes(String(t.id)))

const comunes = (c: Contexto) => ({
  estado: 'nueva' as const,
  origen: c.origen,
  utm: c.utm ?? {},
  notasInternas: c.nota ?? undefined,
  consentimiento: { aceptado: true, fecha: new Date().toISOString() },
})

/**
 * Guarda una consulta de obra (docs/05 §6): primero los adjuntos, después la consulta con todo
 * relacionado. Con overrideAccess: la API pública no puede crear consultas.
 */
export async function guardarConsultaObra(datos: DatosObra, archivos: File[], c: Contexto) {
  const payload = await getPayload({ config })
  const adjuntos = await guardarAdjuntos(payload, archivos)
  const tipologias = elegidas(c.tipologias, datos.tipologias)
  return payload.create({
    collection: 'consultas',
    overrideAccess: true,
    data: {
      ...comunes(c),
      tipo: 'obra',
      nombre: datos.nombre,
      empresa: datos.empresa,
      telefono: datos.telefono || undefined,
      email: datos.email || undefined,
      localidad: datos.localidad || undefined,
      tipologias: tipologias.map((t) => t.id),
      mensaje: datos.mensaje || undefined,
      obra: {
        unidades: datos.unidades,
        etapa: datos.etapa || undefined,
        plazoEstimado: datos.fecha || undefined,
        tipologiasPorUnidad: tipologias.map((t) => t.nombre).join(', ') || undefined,
      },
      adjuntos,
    },
  })
}

/** Guarda un pedido de presupuesto (o una "otra consulta") del formulario general. */
export async function guardarConsultaPresupuesto(
  datos: DatosPresupuesto,
  archivos: File[],
  c: Contexto,
) {
  const payload = await getPayload({ config })
  const adjuntos = await guardarAdjuntos(payload, archivos)
  return payload.create({
    collection: 'consultas',
    overrideAccess: true,
    data: {
      ...comunes(c),
      tipo: tipoDeConsulta(datos.necesidades, c.origen),
      nombre: datos.nombre,
      telefono: datos.telefono || undefined,
      email: datos.email || undefined,
      localidad: datos.localidad,
      tipologias: elegidas(c.tipologias, datos.necesidades).map((t) => t.id),
      otroMueble: datos.necesidades.includes(OTRO_MUEBLE),
      mensaje: datos.mensaje || undefined,
      adjuntos,
    },
  })
}

/**
 * Guarda un pedido del servicio de taller (D-050). Las placas se guardan solo si siguen publicadas
 * en el catálogo: un id viejo o inventado no llega a la consulta.
 */
export async function guardarConsultaTaller(datos: DatosTaller, archivos: File[], c: Contexto) {
  const payload = await getPayload({ config })
  const ids = datos.placas.map(Number)
  const placas = ids.length
    ? (
        await payload.find({
          collection: 'materiales',
          where: { and: [{ id: { in: ids } }, { disponible: { not_equals: false } }] },
          depth: 0,
          limit: ids.length,
          select: { slug: true },
        })
      ).docs.map((p) => p.id)
    : []
  const adjuntos = await guardarAdjuntos(payload, archivos)
  const trabajos = new Set(datos.trabajos)
  return payload.create({
    collection: 'consultas',
    overrideAccess: true,
    data: {
      ...comunes(c),
      tipo: 'taller',
      nombre: datos.nombre,
      empresa: datos.empresa || undefined,
      telefono: datos.telefono || undefined,
      email: datos.email || undefined,
      localidad: datos.localidad || undefined,
      mensaje: datos.mensaje || undefined,
      taller: {
        // En el orden en que las eligió.
        placas: ids.filter((id) => placas.includes(id)),
        cantidadPlacas: datos.cantidadPlacas === '' ? undefined : datos.cantidadPlacas,
        pegadoDeCanto: trabajos.has('canto'),
        perforado: trabajos.has('perforado'),
        mecanizado: trabajos.has('cnc'),
        entrega: datos.entrega || undefined,
        plazo: datos.plazo || undefined,
      },
      adjuntos,
    },
  })
}
