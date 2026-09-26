import { IconoWhatsApp } from '@/components/ui/iconos'
import { cn } from '@/lib/cn'
import { UI } from '@/lib/ui-strings'

type Props = {
  href: string
  /** Texto del botón (por defecto, el nombre del canal). */
  label?: string
  /** Primario cuando WhatsApp es la acción principal (la ficha de una placa, docs/06 §1.2). */
  primario?: boolean
  className?: string
}

/** Botón de WhatsApp (canal directo, docs/09 §2): ícono + nombre del canal o la acción. */
export function EnlaceWhatsApp({ href, label = UI.contacto.whatsapp, primario, className }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-tracking="whatsapp"
      className={cn('btn', primario ? 'btn-primary' : 'btn-secondary', className)}
    >
      <IconoWhatsApp />
      {label}
      <span className="sr-only"> {UI.nuevaPestana}</span>
    </a>
  )
}
