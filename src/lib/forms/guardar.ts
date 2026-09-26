import config from '@payload-config'
import { getPayload } from 'payload'

import type { DatosObra } from './obra'

type Opciones = { origen: string; tipologias: { id: number; nombre: string }[] }

/** Un archivo que no se pudo guardar (dañado o con otro formato del que dice su extensión). */
export class AdjuntoIlegible extends Error {
  constructor(public archivo: string) {
    super(`Adjunto ilegible: ${archivo}`)
  }
}

/**
 * Guarda una consulta de obra (docs/05 §6): primero los adjuntos (colección privada), después la
 * consulta con todo relacionado. Se crea con overrideAccess: la API pública no puede crear consultas.
 */
export async function guardarConsultaObra(datos: DatosObra, archivos: File[], opciones: Opciones) {
  const payload = await getPayload({ config })

  const adjuntos: number[] = []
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
      adjuntos.push(doc.id)
    } catch {
      // Sin consulta no quedan adjuntos sueltos: se borran los que ya se habían subido.
      for (const id of adjuntos)
        await payload.delete({ collection: 'adjuntosConsultas', id, overrideAccess: true })
      throw new AdjuntoIlegible(archivo.name)
    }
  }

  const elegidas = opciones.tipologias.filter((t) => datos.tipologias.includes(String(t.id)))
  return payload.create({
    collection: 'consultas',
    overrideAccess: true,
    data: {
      tipo: 'obra',
      estado: 'nueva',
      nombre: datos.nombre,
      empresa: datos.empresa,
      telefono: datos.telefono || undefined,
      email: datos.email || undefined,
      localidad: datos.localidad || undefined,
      tipologias: elegidas.map((t) => t.id),
      mensaje: datos.mensaje || undefined,
      obra: {
        unidades: datos.unidades,
        etapa: datos.etapa || undefined,
        plazoEstimado: datos.fecha || undefined,
        tipologiasPorUnidad: elegidas.map((t) => t.nombre).join(', ') || undefined,
      },
      adjuntos,
      origen: opciones.origen,
      consentimiento: { aceptado: true, fecha: new Date().toISOString() },
    },
  })
}
