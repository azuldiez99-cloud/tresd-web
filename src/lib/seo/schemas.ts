import { datosDeContacto, datoVisible, nombreProvincia } from '@/lib/contacto'
import type { MediaData } from '@/lib/media'
import type { Contacto } from '@/payload-types'

/**
 * Datos estructurados schema.org en JSON-LD (docs/08 §4). Funciones puras: reciben los datos ya
 * leídos del CMS. Regla: solo datos confirmados. Los contactos pasan por `datosDeContacto(…, false)`,
 * que descarta todo lo que tenga `confirmado: false` (D-028); los documentos de ejemplo no llaman
 * a estas funciones.
 */

export type Schema = Record<string, unknown>

export type DatosSitio = {
  /** Origen del sitio sin barra final. */
  base: string
  nombre: string
  descripcion?: string | null
  logo: MediaData | null
  contacto: Contacto
}

const CONTEXTO = 'https://schema.org'

export const idOrganizacion = (base: string) => `${base}/#organizacion`
export const idNegocio = (base: string) => `${base}/#negocio`
export const idSitioWeb = (base: string) => `${base}/#sitio`

const absoluta = (base: string, url: string) => new URL(url, `${base}/`).href

/** Localidades de la zona de trabajo (global Contacto) como `areaServed`. */
function areaServida(contacto: Contacto): Schema[] {
  return (contacto.zonaTrabajo ?? []).map((z) => ({
    '@type': 'City',
    name: z.localidad,
    containedInPlace: { '@type': 'State', name: nombreProvincia(z.provincia) },
  }))
}

/** Teléfono en formato internacional legible: +54 299 595-8060. */
export function telefonoInternacional(texto: string): string {
  const limpio = texto.trim()
  return limpio.startsWith('+') ? limpio : `+54 ${limpio.replace(/^0/, '')}`
}

function imagenLogo(d: DatosSitio): Schema | undefined {
  if (!d.logo) return undefined
  return {
    '@type': 'ImageObject',
    url: absoluta(d.base, d.logo.url),
    ...(d.logo.width ? { width: d.logo.width } : {}),
    ...(d.logo.height ? { height: d.logo.height } : {}),
  }
}

/** `Organization`: va en todas las páginas (layout). */
export function schemaOrganizacion(d: DatosSitio): Schema {
  const c = datosDeContacto(d.contacto, false)
  const sameAs = c.redes.map((r) => r.url)
  const puntoDeContacto =
    c.telefono || c.email
      ? {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          areaServed: 'AR',
          availableLanguage: 'es',
          ...(c.telefono ? { telephone: telefonoInternacional(c.telefono.texto) } : {}),
          ...(c.email ? { email: c.email.texto } : {}),
        }
      : undefined

  return {
    '@context': CONTEXTO,
    '@type': 'Organization',
    '@id': idOrganizacion(d.base),
    name: d.nombre,
    url: `${d.base}/`,
    ...(d.descripcion ? { description: d.descripcion } : {}),
    ...(d.logo ? { logo: imagenLogo(d) } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    ...(puntoDeContacto ? { contactPoint: puntoDeContacto } : {}),
  }
}

/**
 * `HomeAndConstructionBusiness` (subtipo de LocalBusiness): home y /contacto. La dirección solo
 * lleva calle si está confirmada; si no, localidad y provincia (docs/06 §11).
 */
export function schemaNegocioLocal(d: DatosSitio): Schema {
  const contacto = d.contacto
  const c = datosDeContacto(contacto, false)
  const calle = datoVisible(contacto.direccion, false)
  const localidad = datoVisible(contacto.localidad, false)
  const provincia = datoVisible(contacto.provincia, false)
  const codigoPostal = datoVisible(contacto.codigoPostal, false)
  const mapa = datoVisible(contacto.mapsUrl, false)
  const coordenadas = contacto.coordenadas

  const direccion = {
    '@type': 'PostalAddress',
    ...(calle ? { streetAddress: calle.texto } : {}),
    ...(localidad ? { addressLocality: localidad.texto } : {}),
    ...(provincia ? { addressRegion: provincia.texto } : {}),
    ...(codigoPostal ? { postalCode: codigoPostal.texto } : {}),
    addressCountry: 'AR',
  }

  const zona = areaServida(contacto)

  return {
    '@context': CONTEXTO,
    '@type': 'HomeAndConstructionBusiness',
    '@id': idNegocio(d.base),
    name: d.nombre,
    url: `${d.base}/`,
    parentOrganization: { '@id': idOrganizacion(d.base) },
    ...(d.descripcion ? { description: d.descripcion } : {}),
    ...(d.logo ? { image: absoluta(d.base, d.logo.url), logo: imagenLogo(d) } : {}),
    ...(c.telefono ? { telephone: telefonoInternacional(c.telefono.texto) } : {}),
    ...(c.email ? { email: c.email.texto } : {}),
    address: direccion,
    ...(coordenadas?.confirmado && coordenadas.lat != null && coordenadas.lng != null
      ? {
          geo: { '@type': 'GeoCoordinates', latitude: coordenadas.lat, longitude: coordenadas.lng },
        }
      : {}),
    ...(zona.length ? { areaServed: zona } : {}),
    ...(mapa ? { hasMap: mapa.texto } : {}),
    ...(c.redes.length ? { sameAs: c.redes.map((r) => r.url) } : {}),
  }
}

/** `WebSite`: home. */
export function schemaSitioWeb(d: Pick<DatosSitio, 'base' | 'nombre'>): Schema {
  return {
    '@context': CONTEXTO,
    '@type': 'WebSite',
    '@id': idSitioWeb(d.base),
    name: d.nombre,
    url: `${d.base}/`,
    inLanguage: 'es-AR',
    publisher: { '@id': idOrganizacion(d.base) },
  }
}

export type Miga = { nombre: string; ruta: string }

/** `BreadcrumbList`: páginas de 2.º nivel (docs/06 §1.4). El último tramo es la página actual. */
export function schemaMigas(base: string, migas: Miga[]): Schema {
  return {
    '@context': CONTEXTO,
    '@type': 'BreadcrumbList',
    itemListElement: migas.map((m, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: m.nombre,
      item: absoluta(base, m.ruta),
    })),
  }
}

export type DatosServicio = {
  nombre: string
  descripcion?: string | null
  ruta: string
  imagen?: MediaData | null
}

/** `Service`: cada tipología y /constructoras (docs/08 §4). El proveedor es la organización del layout. */
export function schemaServicio(d: Pick<DatosSitio, 'base' | 'contacto'>, s: DatosServicio): Schema {
  const zona = areaServida(d.contacto)
  return {
    '@context': CONTEXTO,
    '@type': 'Service',
    name: s.nombre,
    serviceType: s.nombre,
    url: absoluta(d.base, s.ruta),
    provider: { '@id': idOrganizacion(d.base) },
    ...(s.descripcion ? { description: s.descripcion } : {}),
    ...(s.imagen ? { image: absoluta(d.base, s.imagen.url) } : {}),
    ...(zona.length ? { areaServed: zona } : {}),
  }
}

/** `FAQPage`: solo con preguntas y respuestas reales (docs/08 §4). */
export function schemaPreguntas(preguntas: { pregunta: string; respuesta: string }[]): Schema {
  return {
    '@context': CONTEXTO,
    '@type': 'FAQPage',
    mainEntity: preguntas.map((p) => ({
      '@type': 'Question',
      name: p.pregunta,
      acceptedAnswer: { '@type': 'Answer', text: p.respuesta },
    })),
  }
}

/** `ItemList`: páginas índice (hub de tipologías, proyectos). */
export function schemaLista(base: string, items: { nombre: string; ruta: string }[]): Schema {
  return {
    '@context': CONTEXTO,
    '@type': 'ItemList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.nombre,
      url: absoluta(base, item.ruta),
    })),
  }
}

export type DatosProyecto = {
  nombre: string
  descripcion?: string | null
  ruta: string
  imagenes: MediaData[]
  anio?: number | null
  ubicacion?: string | null
}

/**
 * `CreativeWork` de un proyecto (docs/08 §4), creado por la organización del layout. Solo con
 * proyectos reales: nunca uno de ejemplo ni imágenes presentadas como la obra si no lo son.
 */
export function schemaProyecto(base: string, p: DatosProyecto): Schema {
  return {
    '@context': CONTEXTO,
    '@type': 'CreativeWork',
    name: p.nombre,
    url: absoluta(base, p.ruta),
    creator: { '@id': idOrganizacion(base) },
    ...(p.descripcion ? { description: p.descripcion } : {}),
    ...(p.imagenes.length ? { image: p.imagenes.map((i) => absoluta(base, i.url)) } : {}),
    ...(p.anio ? { dateCreated: String(p.anio) } : {}),
    ...(p.ubicacion ? { locationCreated: { '@type': 'Place', name: p.ubicacion } } : {}),
  }
}

export type DatosArticulo = {
  titulo: string
  descripcion?: string | null
  ruta: string
  imagen?: MediaData | null
  /** ISO. Fecha de creación del documento. */
  publicado: string
  /** ISO. La fecha de revisión de TRES D o, si no hay, la última edición. */
  modificado: string
}

/**
 * `Article` de una guía (Paso 5.4): autor y editor, la organización del layout. Solo con guías
 * reales (no de ejemplo), como el resto de los schemas.
 */
export function schemaArticulo(base: string, a: DatosArticulo): Schema {
  return {
    '@context': CONTEXTO,
    '@type': 'Article',
    headline: a.titulo,
    url: absoluta(base, a.ruta),
    mainEntityOfPage: absoluta(base, a.ruta),
    inLanguage: 'es-AR',
    author: { '@id': idOrganizacion(base) },
    publisher: { '@id': idOrganizacion(base) },
    datePublished: a.publicado,
    dateModified: a.modificado,
    ...(a.descripcion ? { description: a.descripcion } : {}),
    ...(a.imagen ? { image: absoluta(base, a.imagen.url) } : {}),
  }
}
