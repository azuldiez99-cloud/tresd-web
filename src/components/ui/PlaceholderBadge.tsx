import { cn } from '@/lib/cn'
import { UI } from '@/lib/ui-strings'

type PlaceholderBadgeProps = {
  /** `esquina`: sobre una imagen (el contenedor tiene que ser `relative`). `linea`: junto a un dato. */
  posicion?: 'esquina' | 'linea'
  etiqueta?: string
  className?: string
}

/**
 * Marca de contenido de ejemplo (docs/11 §5). Quien la usa decide si se muestra: solo con
 * `esPlaceholder` y el ajuste `mostrarAvisosPlaceholder` activos.
 */
export function PlaceholderBadge({
  posicion = 'linea',
  etiqueta = UI.ejemplo,
  className,
}: PlaceholderBadgeProps) {
  return (
    <span
      className={cn(
        'inline-block border border-border-ui bg-bg px-2 py-1 text-medida leading-none text-fg-heading uppercase',
        posicion === 'esquina' && 'absolute top-3 left-3 z-1',
        className,
      )}
    >
      {etiqueta}
    </span>
  )
}
