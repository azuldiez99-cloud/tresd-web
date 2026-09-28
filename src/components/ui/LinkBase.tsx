import Link from 'next/link'
import type { AnchorHTMLAttributes, ReactNode } from 'react'

import { esEsquemaEspecial, esExterno } from '@/lib/rutas'
import { UI } from '@/lib/ui-strings'

import { VisuallyHidden } from './VisuallyHidden'

export type LinkBaseProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target'> & {
  href: string
  /** Abre en otra pestaña con aviso para lectores de pantalla (docs/04 §5.3). */
  nuevaPestana?: boolean
  /** Solo rutas internas: false para links que no conviene precargar (muchos al mismo destino). */
  prefetch?: boolean
  children: ReactNode
}

/**
 * Elige el elemento correcto para un link: `next/link` para rutas internas (prefetch y navegación
 * del lado del cliente) y `<a>` para otros dominios, teléfono, email y WhatsApp.
 */
export function LinkBase({
  href,
  nuevaPestana = false,
  prefetch,
  rel,
  children,
  ...resto
}: LinkBaseProps) {
  const contenido = (
    <>
      {children}
      {nuevaPestana && <VisuallyHidden> {UI.nuevaPestana}</VisuallyHidden>}
    </>
  )
  const target = nuevaPestana ? '_blank' : undefined

  if (esExterno(href) || esEsquemaEspecial(href)) {
    const relFinal = esExterno(href) ? (rel ?? 'noopener noreferrer') : rel
    return (
      <a href={href} target={target} rel={relFinal} {...resto}>
        {contenido}
      </a>
    )
  }

  return (
    <Link href={href} target={target} rel={rel} prefetch={prefetch} {...resto}>
      {contenido}
    </Link>
  )
}
