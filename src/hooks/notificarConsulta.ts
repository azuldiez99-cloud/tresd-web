import type { CollectionAfterChangeHook } from 'payload'

import { datoVisible } from '@/lib/contacto'
import { TRABAJOS_TALLER } from '@/lib/forms/opciones'
import { type DatosConsulta, emailAcuse, emailNotificacion } from '@/lib/emails/consulta'
import { getEnv } from '@/lib/env'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import type { Consulta } from '@/payload-types'

/** Nombres de lo que pidió: tipologías y "otro mueble". */
async function necesidades(
  doc: Consulta,
  buscar: (ids: number[]) => Promise<string[]>,
): Promise<string[]> {
  const ids = (doc.tipologias ?? []).map((t) => (typeof t === 'object' ? t.id : t))
  const nombres = ids.length ? await buscar(ids) : []
  if (doc.otroMueble) nombres.push('Otro mueble')
  if (doc.tipo === 'otra') nombres.push('Otra consulta')
  return nombres
}

/** Pedido de taller (D-050) para el email: nombres de las placas y lo que pide además del corte. */
async function pedidoDeTaller(
  doc: Consulta,
  buscar: (ids: number[]) => Promise<string[]>,
): Promise<DatosConsulta['taller']> {
  const t = doc.taller
  if (doc.tipo !== 'taller' || !t) return null
  const ids = (t.placas ?? []).map((p) => (typeof p === 'object' ? p.id : p))
  const marcados = { canto: t.pegadoDeCanto, perforado: t.perforado, cnc: t.mecanizado }
  return {
    placas: ids.length ? await buscar(ids) : [],
    cantidadPlacas: t.cantidadPlacas,
    trabajos: TRABAJOS_TALLER.filter((x) => marcados[x.value]).map((x) => x.label),
    entrega: t.entrega,
    plazo: t.plazo,
  }
}

/**
 * Al crearse una consulta (docs/05 §6): notificación interna a CONTACT_NOTIFY_EMAIL y, si está
 * activado en Ajustes, acuse al cliente. Sin adaptador de email (hasta el Paso 4.7, PH-041) Payload
 * los escribe en la consola. Un envío que falla no deshace la consulta: queda en /admin.
 */
export const notificarConsulta: CollectionAfterChangeHook<Consulta> = async ({
  doc,
  operation,
  req,
}) => {
  if (operation !== 'create') return doc
  const { payload } = req
  const env = getEnv()

  try {
    const datos: DatosConsulta = {
      id: doc.id,
      tipo: doc.tipo,
      nombre: doc.nombre,
      empresa: doc.empresa,
      telefono: doc.telefono,
      email: doc.email,
      localidad: doc.localidad,
      necesidades: await necesidades(doc, async (ids) => {
        const { docs } = await payload.find({
          collection: 'tipologias',
          where: { id: { in: ids } },
          depth: 0,
          limit: ids.length,
          select: { nombre: true },
          req,
        })
        return docs.map((t) => t.nombre)
      }),
      mensaje: doc.mensaje,
      obra: doc.tipo === 'obra' ? doc.obra : null,
      taller: await pedidoDeTaller(doc, async (ids) => {
        const { docs } = await payload.find({
          collection: 'materiales',
          where: { id: { in: ids } },
          depth: 0,
          limit: ids.length,
          select: { nombre: true },
          req,
        })
        // En el orden del pedido.
        const nombres = new Map(docs.map((p) => [p.id, p.nombre]))
        return ids.flatMap((id) => nombres.get(id) ?? [])
      }),
      adjuntos: (doc.adjuntos ?? []).length,
      origen: doc.origen,
      utm: doc.utm,
      nota: doc.notasInternas,
    }

    if (env.CONTACT_NOTIFY_EMAIL) {
      const url = new URL(`/admin/collections/consultas/${doc.id}`, env.NEXT_PUBLIC_SITE_URL).href
      const email = emailNotificacion(datos, url)
      await payload.sendEmail({
        to: env.CONTACT_NOTIFY_EMAIL,
        replyTo: doc.email || undefined,
        subject: email.asunto,
        text: email.texto,
        html: email.html,
      })
    } else {
      payload.logger.warn(`Consulta ${doc.id} sin notificar: falta CONTACT_NOTIFY_EMAIL (PH-024).`)
    }

    const ajustes = await payload.findGlobal({ slug: 'ajustes', depth: 0, req })
    const t = ajustes.textosFormulario
    if (doc.email && t?.enviarAcuse && t.textoAcuse?.trim()) {
      const contacto = await payload.findGlobal({ slug: 'contacto', depth: 0, req })
      // Solo un número confirmado sale en un email.
      const numero = datoVisible(contacto.whatsapp, false)
      const email = emailAcuse(datos, {
        asunto: t.asuntoAcuse || 'Recibimos tu consulta',
        cuerpo: t.textoAcuse,
        whatsapp: numero
          ? buildWhatsAppUrl(numero.texto, contacto.mensajesWhatsApp?.general)
          : null,
        firma: ajustes.nombreSitio ?? '',
      })
      await payload.sendEmail({
        to: doc.email,
        subject: email.asunto,
        text: email.texto,
        html: email.html,
      })
    }
  } catch (e) {
    // Sin datos personales en el log (docs/04 §10).
    payload.logger.error(
      `No se pudo enviar el email de la consulta ${doc.id}: ${e instanceof Error ? e.message : String(e)}`,
    )
  }
  return doc
}
