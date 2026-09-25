import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

export type NivelTitulo = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
export type TamanoTitulo = 'h1' | 'h2' | 'h3' | 'h4'

const TAMANOS: Record<TamanoTitulo, string> = {
  h1: 'text-h1',
  h2: 'text-h2',
  h3: 'text-h3',
  h4: 'text-h4',
}

type HeadingProps = {
  /** Nivel semántico. Un solo h1 por página; sin saltar niveles (docs/02 §3.2). */
  as: NivelTitulo
  /** Estilo visual. Por defecto, el del nivel (h5 y h6 usan el de h4). */
  tamano?: TamanoTitulo
  id?: string
  className?: string
  children: ReactNode
}

/** Título con nivel y tamaño separados: el nivel es semántica, el tamaño es una clase. */
export function Heading({ as: Tag, tamano, id, className, children }: HeadingProps) {
  const estilo = tamano ?? (Tag === 'h5' || Tag === 'h6' ? 'h4' : Tag)
  return (
    <Tag id={id} className={cn(TAMANOS[estilo], className)}>
      {children}
    </Tag>
  )
}
