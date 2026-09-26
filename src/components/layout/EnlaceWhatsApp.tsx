import { IconoWhatsApp } from '@/components/ui/iconos'
import { cn } from '@/lib/cn'
import { UI } from '@/lib/ui-strings'

type Props = { href: string; className?: string }

/** Botón secundario de WhatsApp (canal directo, docs/09 §2): ícono + nombre del canal. */
export function EnlaceWhatsApp({ href, className }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-tracking="whatsapp"
      className={cn('btn btn-secondary', className)}
    >
      <IconoWhatsApp />
      {UI.contacto.whatsapp}
      <span className="sr-only"> {UI.nuevaPestana}</span>
    </a>
  )
}
