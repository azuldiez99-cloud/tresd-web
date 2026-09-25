import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

const TAMANOS = {
  lead: 'text-lead',
  body: 'text-body',
  small: 'text-small',
  caption: 'text-caption',
  medida: 'text-medida',
} as const

const TONOS = {
  normal: '',
  suave: 'text-fg-muted',
  titulo: 'text-fg-heading',
} as const

type TextProps = {
  as?: 'p' | 'span' | 'div' | 'figcaption'
  tamano?: keyof typeof TAMANOS
  /** `suave` es para información secundaria; nunca para datos clave (docs/10 §2). */
  tono?: keyof typeof TONOS
  /** Limita el largo de línea a 68ch (docs/02 §3.2). */
  medida?: boolean
  className?: string
  children: ReactNode
}

export function Text({
  as: Tag = 'p',
  tamano = 'body',
  tono = 'normal',
  medida = false,
  className,
  children,
}: TextProps) {
  return (
    <Tag className={cn(TAMANOS[tamano], TONOS[tono], medida && 'max-w-measure', className)}>
      {children}
    </Tag>
  )
}
