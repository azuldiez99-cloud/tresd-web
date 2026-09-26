import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'
import type { Tema } from '@/lib/design/contrast'

const ESPACIADOS = {
  normal: 'py-section',
  respiro: 'py-section-respiro',
  galeria: 'py-section-galeria',
  ninguno: '',
} as const

type SectionProps = {
  /**
   * Id del H2 de la sección (docs/10 §1.1: cada sección se nombra con su título). Solo los bloques
   * sin titular propio (texto, frase, imagen) van sin nombre: no son una región con título.
   */
  tituloId: string | undefined
  /** Ancla para links del tipo /#proceso (campo `ancla` del CMS). */
  id?: string
  tema?: Tema
  espaciado?: keyof typeof ESPACIADOS
  className?: string
  children: ReactNode
}

/**
 * Sección del sitio: aplica el tema (docs/02 §2.5), el aire vertical y el margen para anclas bajo
 * el header fijo. No centra el contenido: eso lo hace `Container`, así las imágenes pueden ir a sangre.
 */
export function Section({
  tituloId,
  id,
  tema = 'crema',
  espaciado = 'normal',
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={tituloId}
      data-theme={tema}
      className={cn(ESPACIADOS[espaciado], id && 'scroll-mt-header', className)}
    >
      {children}
    </section>
  )
}
