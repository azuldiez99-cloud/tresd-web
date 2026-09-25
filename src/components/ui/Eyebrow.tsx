import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

const TONOS = {
  suave: 'text-fg-muted',
  /** El detalle de cobre de la sección (docs/02 §2.4): uno por sección, como máximo. */
  acento: 'text-accent-text',
} as const

export type TonoMono = keyof typeof TONOS

type EyebrowProps = {
  as?: 'p' | 'span'
  tono?: TonoMono
  className?: string
  children: ReactNode
}

/** Rótulo en mono y mayúsculas sobre un título ("QUÉ FABRICAMOS"). */
export function Eyebrow({ as: Tag = 'p', tono = 'suave', className, children }: EyebrowProps) {
  return <Tag className={cn('text-eyebrow', TONOS[tono], className)}>{children}</Tag>
}

type IndexProps = {
  /** Número de orden (1 → "01"). */
  numero: number
  /** Total opcional: "01 / 05". */
  total?: number
  tono?: TonoMono
  /**
   * Dentro de un `<ol>` el lector de pantalla ya anuncia la posición: el número se oculta para no
   * repetirlo. Fuera de una lista, pasar `false`.
   */
  decorativo?: boolean
  className?: string
}

export const formatearIndice = (n: number) => String(n).padStart(2, '0')

/** Numeración técnica en mono (01, 02…). Nunca íconos para numerar (docs/02 §3.2). */
export function Index({
  numero,
  total,
  tono = 'acento',
  decorativo = true,
  className,
}: IndexProps) {
  return (
    <span
      aria-hidden={decorativo || undefined}
      className={cn('text-eyebrow tabular-nums', TONOS[tono], className)}
    >
      {formatearIndice(numero)}
      {total !== undefined && ` / ${formatearIndice(total)}`}
    </span>
  )
}
