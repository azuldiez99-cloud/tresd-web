'use client'

import { usePathname } from 'next/navigation'

import { Button } from '@/components/ui'
import { IconoWhatsApp } from '@/components/ui/iconos'
import type { CtaResuelto } from '@/lib/links'

/** En /constructoras el CTA del header lleva al formulario B2B de la misma página (docs/09 §2). */
const RUTA_B2B = '/constructoras'
const ANCLA_B2B = '#cotizar'

/** `/presupuesto?origen=<ruta actual>`: el formulario sabe desde dónde se pidió (docs/09 §2). */
export function hrefPresupuesto(base: string, ruta: string): string {
  // La base puede traer parámetros propios (?tipologia=cocinas): se suman, no se pisan.
  const [camino, consulta = ''] = base.split('?')
  const parametros = new URLSearchParams(consulta)
  parametros.set('origen', ruta)
  return `${camino}?${parametros}`
}

type BotonCtaProps = {
  cta: CtaResuelto
  /** Texto alternativo para mobile (el header usa "Presupuesto"). */
  labelMobile?: string
  /** Solo el CTA del header apunta a #cotizar dentro de /constructoras. */
  anclaEnB2B?: boolean
  anchoCompleto?: boolean
  /** Flecha → que se desplaza 4 px en hover (links que llevan a otra página). */
  flecha?: boolean
  className?: string
}

/** Botón de un CTA del CMS. Las acciones de presupuesto completan su destino con la ruta actual. */
export function BotonCta({
  cta,
  labelMobile,
  anclaEnB2B,
  anchoCompleto,
  flecha,
  className,
}: BotonCtaProps) {
  const ruta = usePathname()
  const href =
    cta.accion !== 'presupuesto'
      ? cta.href
      : anclaEnB2B && ruta === RUTA_B2B
        ? ANCLA_B2B
        : hrefPresupuesto(cta.href, ruta)

  return (
    <Button
      href={href}
      variante={cta.variante}
      nuevaPestana={cta.nuevaPestana}
      anchoCompleto={anchoCompleto}
      flecha={flecha}
      className={className}
      data-tracking={cta.idTracking}
    >
      {cta.accion === 'whatsapp' && <IconoWhatsApp />}
      {labelMobile ? (
        <>
          <span className="xl:hidden">{labelMobile}</span>
          <span className="hidden xl:inline">{cta.label}</span>
        </>
      ) : (
        cta.label
      )}
    </Button>
  )
}
