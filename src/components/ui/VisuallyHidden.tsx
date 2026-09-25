import type { ReactNode } from 'react'

/** Texto solo para lectores de pantalla (p. ej. el aviso de "se abre en una pestaña nueva"). */
export function VisuallyHidden({ children }: { children: ReactNode }) {
  return <span className="sr-only">{children}</span>
}
