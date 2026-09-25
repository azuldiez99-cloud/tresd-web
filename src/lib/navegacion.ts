import type { Navegacion } from '@/payload-types'

import { resolverLink } from './links'
import { mediaDesdeCMS, type MediaData } from './media'

export type HijoNav = {
  id: string
  label: string
  href: string
  nuevaPestana: boolean
  /** Las tipologías van destacadas en el submenú, con su imagen de portada (docs/06 §3). */
  tipologia: boolean
  imagen: MediaData | null
}

export type ItemNav = {
  id: string
  label: string
  href: string
  nuevaPestana: boolean
  soloMobile: boolean
  hijos: HijoNav[]
}

type LinkNav = NonNullable<NonNullable<Navegacion['items']>[number]['link']>

function imagenDeTipologia(link: LinkNav | undefined): MediaData | null {
  const doc = link?.documento
  if (doc?.relationTo !== 'tipologias' || typeof doc.value !== 'object') return null
  return mediaDesdeCMS(doc.value.imagenPortada)
}

/** Ítems del menú listos para el header. Los que no tienen destino válido no se muestran. */
export function navDesdeCMS(nav: Navegacion): ItemNav[] {
  return (nav.items ?? []).flatMap((item, i) => {
    const destino = resolverLink(item.link)
    if (!destino) return []
    const hijos = (item.hijos ?? []).flatMap((hijo, j) => {
      const d = resolverLink(hijo.link)
      if (!d) return []
      return [
        {
          id: hijo.id ?? `${i}-${j}`,
          label: hijo.label,
          ...d,
          tipologia: hijo.link?.documento?.relationTo === 'tipologias',
          imagen: imagenDeTipologia(hijo.link),
        },
      ]
    })
    return [
      {
        id: item.id ?? String(i),
        label: item.label,
        ...destino,
        soloMobile: item.soloMobile === true,
        hijos,
      },
    ]
  })
}
