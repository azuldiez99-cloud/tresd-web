import { rutaPublica } from './rutas'

/** Forma del campo `link` del CMS (src/fields). Estructural para servir a cualquier global o bloque. */
export type LinkCMS = {
  tipo?: 'interno' | 'ruta' | 'externo' | null
  nuevaPestana?: boolean | null
  documento?: {
    relationTo: string
    value: number | { slug?: string | null }
  } | null
  ruta?: string | null
  url?: string | null
}

export type Enlace = { href: string; nuevaPestana: boolean }

/**
 * Convierte un link del CMS en un destino navegable. Un link interno necesita el documento poblado
 * (consulta con depth ≥ 1); si no lo está o falta el dato, devuelve null y el link no se muestra.
 */
export function resolverLink(link: LinkCMS | null | undefined): Enlace | null {
  if (!link) return null
  const nuevaPestana = link.nuevaPestana === true
  switch (link.tipo ?? 'interno') {
    case 'ruta':
      return link.ruta ? { href: link.ruta, nuevaPestana } : null
    case 'externo':
      return link.url ? { href: link.url, nuevaPestana } : null
    default: {
      const valor = link.documento?.value
      if (!valor || typeof valor === 'number' || !valor.slug) return null
      return { href: rutaPublica(link.documento?.relationTo, valor.slug), nuevaPestana }
    }
  }
}

export type CtaCMS = {
  label?: string | null
  accion?: 'link' | 'presupuesto' | 'whatsapp' | null
  variante?: 'primario' | 'secundario' | null
  link?: LinkCMS | null
  idTracking?: string | null
}

/** Botón ya resuelto. `presupuesto` se completa con `?origen=` en el cliente (BotonPresupuesto). */
export type CtaResuelto = {
  label: string
  accion: 'link' | 'presupuesto' | 'whatsapp'
  variante: 'primario' | 'secundario'
  href: string
  nuevaPestana: boolean
  idTracking?: string
}

export const RUTA_PRESUPUESTO = '/presupuesto'

/**
 * `parametrosPresupuesto`: datos que el formulario precarga (`?tipologia=cocinas`, docs/09 §2).
 * El origen lo suma el botón en el cliente.
 */
export function resolverCta(
  cta: CtaCMS | null | undefined,
  whatsappGeneral: string | null,
  parametrosPresupuesto?: Record<string, string>,
): CtaResuelto | null {
  if (!cta?.label) return null
  const accion = cta.accion ?? 'link'
  const base = {
    label: cta.label,
    accion,
    variante: cta.variante ?? 'primario',
    ...(cta.idTracking ? { idTracking: cta.idTracking } : {}),
  }
  if (accion === 'presupuesto') {
    const consulta = new URLSearchParams(parametrosPresupuesto).toString()
    const href = consulta ? `${RUTA_PRESUPUESTO}?${consulta}` : RUTA_PRESUPUESTO
    return { ...base, href, nuevaPestana: false }
  }
  if (accion === 'whatsapp')
    return whatsappGeneral ? { ...base, href: whatsappGeneral, nuevaPestana: true } : null
  const destino = resolverLink(cta.link)
  return destino ? { ...base, ...destino } : null
}
