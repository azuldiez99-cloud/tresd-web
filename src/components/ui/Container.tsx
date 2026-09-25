import type { ElementType, ReactNode } from 'react'

import { cn } from '@/lib/cn'

const ANCHOS = {
  /** Grilla del sitio: hasta 1440 px con los márgenes laterales de cada breakpoint. */
  contenido: 'max-w-content',
  /** Columna de lectura (68ch), para textos largos. */
  texto: 'max-w-measure',
} as const

type ContainerProps = {
  as?: ElementType
  ancho?: keyof typeof ANCHOS
  className?: string
  children: ReactNode
}

/** Centra el contenido y aplica los márgenes laterales de la grilla (docs/02 §4.2). */
export function Container({
  as: Tag = 'div',
  ancho = 'contenido',
  className,
  children,
}: ContainerProps) {
  return <Tag className={cn('mx-auto w-full px-margin', ANCHOS[ancho], className)}>{children}</Tag>
}
