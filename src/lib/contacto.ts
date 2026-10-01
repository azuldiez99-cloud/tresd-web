import type { Contacto } from '@/payload-types'

import { mediaDesdeCMS, type MediaData } from './media'
import { buildWhatsAppUrl } from './whatsapp'

/** Provincias de la zona de trabajo: opciones del CMS y nombre en el sitio (una sola fuente). */
export const PROVINCIAS = [
  { label: 'Neuquén', value: 'neuquen' },
  { label: 'Río Negro', value: 'rio-negro' },
] as const satisfies { label: string; value: string }[]

export const nombreProvincia = (valor: string) =>
  PROVINCIAS.find((p) => p.value === valor)?.label ?? valor

export type ZonaProvincia = { provincia: string; localidades: string[] }

/** Localidades de la zona agrupadas por provincia, en el orden cargado. */
export function zonaPorProvincia(zona: Contacto['zonaTrabajo']): ZonaProvincia[] {
  const grupos = new Map<string, string[]>()
  for (const z of zona ?? [])
    grupos.set(z.provincia, [...(grupos.get(z.provincia) ?? []), z.localidad])
  return [...grupos].map(([valor, localidades]) => ({
    provincia: nombreProvincia(valor),
    localidades,
  }))
}

type Dato = { valor?: string | null; confirmado?: boolean | null } | null | undefined

/** Un dato de contacto que se puede mostrar. `confirmado: false` → lleva la marca de ejemplo. */
export type DatoVisible = { texto: string; confirmado: boolean }

/**
 * Regla de publicación (docs/11 §5, D-019, D-028): un dato confirmado se muestra siempre; uno sin
 * confirmar solo con los avisos de ejemplo activos (desarrollo y preview), y marcado. Así nunca
 * llega a producción un dato de ejemplo presentado como real.
 */
export function datoVisible(dato: Dato, mostrarAvisos: boolean): DatoVisible | null {
  const texto = dato?.valor?.trim()
  if (!texto) return null
  const confirmado = dato?.confirmado === true
  return confirmado || mostrarAvisos ? { texto, confirmado } : null
}

/**
 * `tel:` en formato internacional. Si el número ya viene con +, se respeta; si no, se asume
 * Argentina (+54) con el código de área sin el 0.
 */
export function hrefTelefono(valor: string): string {
  const digitos = valor.replace(/\D/g, '')
  if (valor.trim().startsWith('+')) return `tel:+${digitos}`
  return `tel:+54${digitos.replace(/^0/, '')}`
}

/**
 * WhatsApp se guarda en dígitos (5492995958060). Si termina con el número del teléfono, se muestra
 * igual que el teléfono; si no, en formato internacional.
 */
export function numeroLegible(whatsapp: string, telefono: DatoVisible | null): string {
  const digitos = whatsapp.replace(/\D/g, '')
  const tel = telefono?.texto.replace(/\D/g, '').replace(/^0/, '')
  return telefono && tel && tel.length >= 8 && digitos.endsWith(tel)
    ? telefono.texto
    : `+${digitos}`
}

export type Red = { red: string; url: string }

export type DatosContacto = {
  telefono: (DatoVisible & { href: string }) | null
  /** `visible`: el número como se lee (igual que el teléfono si es el mismo). */
  whatsapp: (DatoVisible & { href: string; visible: string }) | null
  email: (DatoVisible & { href: string }) | null
  /** "Plottier, Neuquén": localidad del taller, sin la dirección exacta. */
  taller: DatoVisible | null
  horarios: DatoVisible | null
  zona: string | null
  /** Lista completa de localidades por provincia (sección Zona de trabajo). */
  localidades: ZonaProvincia[]
  /** Localidad del taller, para marcarla en la lista. */
  localidadTaller: string | null
  redes: Red[]
  /** Mapa estático que abre Google Maps: solo con imagen y link publicable. */
  mapa: { imagen: MediaData; href: string; confirmado: boolean } | null
}

export function datosDeContacto(contacto: Contacto, mostrarAvisos: boolean): DatosContacto {
  const telefono = datoVisible(contacto.telefono, mostrarAvisos)
  const whatsapp = datoVisible(contacto.whatsapp, mostrarAvisos)
  const hrefWhatsApp = whatsapp
    ? buildWhatsAppUrl(whatsapp.texto, contacto.mensajesWhatsApp?.general)
    : null
  const email = datoVisible(contacto.email, mostrarAvisos)
  const localidad = datoVisible(contacto.localidad, mostrarAvisos)
  const provincia = datoVisible(contacto.provincia, mostrarAvisos)

  return {
    telefono: telefono ? { ...telefono, href: hrefTelefono(telefono.texto) } : null,
    whatsapp:
      whatsapp && hrefWhatsApp
        ? { ...whatsapp, href: hrefWhatsApp, visible: numeroLegible(whatsapp.texto, telefono) }
        : null,
    email: email ? { ...email, href: `mailto:${email.texto}` } : null,
    taller: localidad
      ? {
          texto: provincia ? `${localidad.texto}, ${provincia.texto}` : localidad.texto,
          confirmado: localidad.confirmado && (provincia?.confirmado ?? true),
        }
      : null,
    horarios: datoVisible(contacto.horarios, mostrarAvisos),
    zona: contacto.zonaResumen?.trim() || null,
    localidades: zonaPorProvincia(contacto.zonaTrabajo),
    localidadTaller: localidad?.texto ?? null,
    redes: (contacto.redes ?? []).map(({ red, url }) => ({ red, url })),
    mapa: mapaVisible(contacto, mostrarAvisos),
  }
}

function mapaVisible(contacto: Contacto, mostrarAvisos: boolean): DatosContacto['mapa'] {
  const link = datoVisible(contacto.mapsUrl, mostrarAvisos)
  const imagen = mediaDesdeCMS(contacto.mapaImagen)
  return link && imagen ? { imagen, href: link.texto, confirmado: link.confirmado } : null
}

/**
 * WhatsApp con el mensaje de una tipología (docs/09 §3): el propio de la tipología o la plantilla
 * del global Contacto, con {tipologia} reemplazado por su nombre ("cocinas").
 */
export function whatsappDeTipologia(
  contacto: Contacto,
  mostrarAvisos: boolean,
  tipologia: { nombre: string; mensajeWhatsApp?: string | null },
): string | null {
  const numero = datoVisible(contacto.whatsapp, mostrarAvisos)
  if (!numero) return null
  const plantilla = tipologia.mensajeWhatsApp?.trim() || contacto.mensajesWhatsApp?.tipologia
  return buildWhatsAppUrl(numero.texto, plantilla, { tipologia: tipologia.nombre.toLowerCase() })
}

/** Plantillas de WhatsApp de Contacto que puede usar una página (docs/09 §3). */
export type MensajeWhatsApp = Exclude<keyof NonNullable<Contacto['mensajesWhatsApp']>, 'tipologia'>

/** WhatsApp con un mensaje de Contacto (p. ej. "Servicio de taller"); el general si está vacío. */
export function whatsappConMensaje(
  contacto: Contacto,
  mostrarAvisos: boolean,
  mensaje: MensajeWhatsApp,
): string | null {
  const numero = datoVisible(contacto.whatsapp, mostrarAvisos)
  if (!numero) return null
  const mensajes = contacto.mensajesWhatsApp
  return buildWhatsAppUrl(numero.texto, mensajes?.[mensaje]?.trim() || mensajes?.general)
}
