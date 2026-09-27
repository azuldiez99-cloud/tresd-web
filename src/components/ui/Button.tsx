import type { ButtonHTMLAttributes, ReactNode } from 'react'

import { cn } from '@/lib/cn'

import { LinkBase, type LinkBaseProps } from './LinkBase'

export type VarianteBoton = 'primario' | 'secundario'

const VARIANTES: Record<VarianteBoton, string> = {
  primario: 'btn-primary',
  secundario: 'btn-secondary',
}

type Comunes = {
  /** Mismos valores que el campo `variante` de los CTA del CMS. */
  variante?: VarianteBoton
  /** Flecha → que se desplaza 4 px en hover (docs/02 §6). */
  flecha?: boolean
  /** Ancho completo en mobile y ancho natural desde 640 px (docs/10 §2). */
  anchoCompleto?: boolean
  className?: string
  children: ReactNode
}

type ComoLink = Comunes & Omit<LinkBaseProps, 'className' | 'children'>
type ComoBoton = Comunes &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & { href?: undefined }

export type ButtonProps = ComoLink | ComoBoton

/**
 * Botón = acción, link = navegación (docs/10 §1.3). Con `href` renderiza un link con aspecto de
 * botón; sin `href`, un `<button>` (por defecto `type="button"`, para no enviar formularios por error).
 */
export function Button({
  variante = 'primario',
  flecha = false,
  anchoCompleto = false,
  className,
  children,
  ...resto
}: ButtonProps) {
  const clases = cn(
    'btn',
    VARIANTES[variante],
    anchoCompleto && variante === 'primario' && 'w-full sm:w-auto',
    className,
  )
  const contenido = (
    <>
      {children}
      {flecha && (
        <span aria-hidden="true" className="btn-arrow">
          →
        </span>
      )}
    </>
  )

  if (resto.href !== undefined) {
    return (
      <LinkBase {...resto} className={clases}>
        {contenido}
      </LinkBase>
    )
  }

  return (
    <button {...resto} type={resto.type ?? 'button'} className={clases}>
      {contenido}
    </button>
  )
}
