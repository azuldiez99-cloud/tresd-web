/**
 * Emails de una consulta (docs/05 §6): notificación interna a TRES D y acuse opcional al cliente.
 * HTML simple y accesible (lang, una columna, texto real, links con texto) y siempre la versión en
 * texto plano. Todo lo que escribió la persona se escapa.
 */

import { ENTREGAS_TALLER } from '@/lib/forms/opciones'

export type Email = { asunto: string; texto: string; html: string }

export type DatosConsulta = {
  id: number | string
  tipo: string
  nombre: string
  empresa?: string | null
  telefono?: string | null
  email?: string | null
  localidad?: string | null
  necesidades: string[]
  mensaje?: string | null
  obra?: {
    unidades?: number | null
    etapa?: string | null
    plazoEstimado?: string | null
  } | null
  /** Servicio de taller (D-050): las placas ya con su nombre. */
  taller?: {
    placas: string[]
    cantidadPlacas?: number | null
    trabajos: string[]
    entrega?: string | null
    plazo?: string | null
  } | null
  adjuntos: number
  origen?: string | null
  utm?: Record<string, string | null | undefined> | null
  nota?: string | null
}

const TIPOS: Record<string, string> = {
  particular: 'Pedido de presupuesto',
  profesional: 'Profesional / estudio',
  obra: 'Obra',
  taller: 'Servicio de taller',
  otra: 'Otra consulta',
}

const ENTREGAS: Record<string, string> = Object.fromEntries(
  ENTREGAS_TALLER.map((e) => [e.value, e.label]),
)

const ETAPAS: Record<string, string> = {
  proyecto: 'Proyecto',
  construccion: 'En construcción',
  terminacion: 'Terminación',
}

export const escapar = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

/** Página HTML mínima: una columna, colores del sistema del cliente de correo. */
function pagina(titulo: string, cuerpo: string): string {
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${escapar(titulo)}</title></head><body style="margin:0;padding:24px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5"><div style="max-width:560px">${cuerpo}</div></body></html>`
}

/** Filas "rótulo: valor" con lo que la persona completó (los vacíos no aparecen). */
function filas(c: DatosConsulta): [string, string][] {
  const utm = Object.entries(c.utm ?? {})
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}=${v}`)
    .join(' · ')
  const lista: [string, string | number | null | undefined][] = [
    ['Tipo', TIPOS[c.tipo] ?? c.tipo],
    ['Nombre', c.nombre],
    ['Empresa y cargo', c.empresa],
    ['Teléfono / WhatsApp', c.telefono],
    ['Email', c.email],
    ['Localidad', c.localidad],
    ['Qué necesita', c.necesidades.join(', ')],
    ['Unidades', c.obra?.unidades],
    ['Etapa de la obra', c.obra?.etapa ? (ETAPAS[c.obra.etapa] ?? c.obra.etapa) : null],
    ['Fecha estimada', c.obra?.plazoEstimado],
    ['Placas', c.taller?.placas.join(', ')],
    ['Cantidad de placas', c.taller?.cantidadPlacas],
    ['Además del corte', c.taller?.trabajos.join(', ')],
    ['Retiro o envío', c.taller?.entrega ? (ENTREGAS[c.taller.entrega] ?? c.taller.entrega) : null],
    ['Para cuándo', c.taller?.plazo],
    ['Mensaje', c.mensaje],
    ['Adjuntos', c.adjuntos ? `${c.adjuntos} (en el panel)` : null],
    ['Página de origen', c.origen],
    ['Campaña', utm],
  ]
  return lista.flatMap(([r, v]) =>
    v === null || v === undefined || v === '' ? [] : [[r, String(v)]],
  )
}

/** Notificación interna: todos los datos y el link al documento en /admin. */
export function emailNotificacion(c: DatosConsulta, urlAdmin: string): Email {
  const asunto = `Nueva consulta: ${c.nombre} · ${TIPOS[c.tipo] ?? c.tipo}`
  const datos = filas(c)
  const texto = [
    asunto,
    '',
    ...(c.nota ? [`⚠ ${c.nota}`, ''] : []),
    ...datos.map(([r, v]) => `${r}: ${v}`),
    '',
    `Abrir en el panel: ${urlAdmin}`,
  ].join('\n')
  const html = pagina(
    asunto,
    [
      `<h1 style="font-size:20px;margin:0 0 16px">${escapar(asunto)}</h1>`,
      c.nota
        ? `<p style="padding:12px;border:1px solid currentColor;margin:0 0 16px"><strong>Atención:</strong> ${escapar(c.nota)}</p>`
        : '',
      '<table role="presentation" style="border-collapse:collapse;width:100%">',
      ...datos.map(
        ([r, v]) =>
          `<tr><th scope="row" style="text-align:left;vertical-align:top;padding:6px 12px 6px 0;white-space:nowrap">${escapar(r)}</th><td style="padding:6px 0;white-space:pre-line">${escapar(v)}</td></tr>`,
      ),
      '</table>',
      `<p style="margin:24px 0 0"><a href="${escapar(urlAdmin)}">Abrir la consulta en el panel</a></p>`,
    ].join(''),
  )
  return { asunto, texto, html }
}

/** Acuse al cliente: el texto editable de Ajustes, el saludo y WhatsApp para adelantar. */
export function emailAcuse(
  c: Pick<DatosConsulta, 'nombre'>,
  opciones: { asunto: string; cuerpo: string; whatsapp: string | null; firma: string },
): Email {
  const saludo = `Hola, ${c.nombre.trim().split(/\s+/)[0]}:`
  const whatsapp = opciones.whatsapp
    ? `Si querés adelantar algo, escribinos por WhatsApp: ${opciones.whatsapp}`
    : ''
  const texto = [
    saludo,
    '',
    opciones.cuerpo,
    ...(whatsapp ? ['', whatsapp] : []),
    '',
    opciones.firma,
  ].join('\n')
  const html = pagina(
    opciones.asunto,
    [
      `<p style="margin:0 0 16px">${escapar(saludo)}</p>`,
      `<p style="margin:0 0 16px;white-space:pre-line">${escapar(opciones.cuerpo)}</p>`,
      opciones.whatsapp
        ? `<p style="margin:0 0 16px"><a href="${escapar(opciones.whatsapp)}">Escribinos por WhatsApp</a></p>`
        : '',
      `<p style="margin:24px 0 0">${escapar(opciones.firma)}</p>`,
    ].join(''),
  )
  return { asunto: opciones.asunto, texto, html }
}
