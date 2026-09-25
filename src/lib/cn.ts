import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/**
 * Estilos tipográficos propios (globals.css). Sin esto, tailwind-merge los toma por colores
 * (`text-h1` y `text-fg-heading` parecen del mismo grupo) y descarta uno de los dos.
 */
export const ESTILOS_TEXTO = [
  'h1',
  'h2',
  'h3',
  'h4',
  'lead',
  'body',
  'small',
  'nav',
  'eyebrow',
  'caption',
  'medida',
] as const

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [{ text: [...ESTILOS_TEXTO] }],
    },
  },
})

/** Une clases condicionales y resuelve conflictos de Tailwind (la última gana). */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
