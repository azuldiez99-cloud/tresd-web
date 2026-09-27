'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { type MouseEvent, useId, useState } from 'react'

import { Sheet } from '@/components/ui'
import { IconoChevron, IconoWhatsApp } from '@/components/ui/iconos'
import { cn } from '@/lib/cn'
import type { CtaResuelto } from '@/lib/links'
import type { ItemNav } from '@/lib/navegacion'
import { UI } from '@/lib/ui-strings'

import { BotonCta } from './BotonCta.client'

type Props = {
  id: string
  abierto: boolean
  onCerrar: () => void
  items: ItemNav[]
  cta: CtaResuelto | null
  telefono: { texto: string; href: string } | null
  whatsapp: { href: string } | null
}

function Desplegable({ item }: { item: ItemNav }) {
  const [abierto, setAbierto] = useState(false)
  const listaId = useId()
  return (
    <>
      <button
        type="button"
        aria-expanded={abierto}
        aria-controls={listaId}
        onClick={() => setAbierto(!abierto)}
        className="flex w-full items-center justify-between gap-4 py-2 text-left text-h2"
      >
        {item.label}
        <IconoChevron className={cn('size-6 transition-transform', abierto && 'rotate-180')} />
      </button>
      <ul id={listaId} hidden={!abierto} className="mb-4 space-y-1 border-l border-border pl-4">
        {item.hijos.map((hijo) => (
          <li key={hijo.id}>
            <Link href={hijo.href} className="link-nav block py-2 text-lead">
              {hijo.label}
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}

/**
 * Menú mobile y tablet a pantalla completa (docs/06 §3): links grandes en Fraunces, "Muebles a
 * medida" como lista desplegable y, al pie, teléfono, WhatsApp y el CTA. Sheet nativo: atrapa el
 * foco, cierra con Esc y devuelve el foco al botón "Menú".
 */
export function MenuMobile({ id, abierto, onCerrar, items, cta, telefono, whatsapp }: Props) {
  const ruta = usePathname()

  // Elegir un destino cierra el menú (la navegación es del lado del cliente: el panel no se va solo).
  const alClic = (evento: MouseEvent) => {
    if ((evento.target as HTMLElement).closest('a')) onCerrar()
  }

  return (
    <Sheet
      id={id}
      abierto={abierto}
      onCerrar={onCerrar}
      titulo={UI.menu}
      ocultarTitulo
      lado="completo"
      tema="carbon"
    >
      {/* Delegación de clics de los links (Enter sobre un link también dispara click). */}
      <div onClick={alClic}>
        <nav aria-label={UI.navegacionPrincipal}>
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                {item.hijos.length > 0 ? (
                  <Desplegable item={item} />
                ) : (
                  <Link
                    href={item.href}
                    aria-current={ruta === item.href ? 'page' : undefined}
                    className="block py-2 text-h2"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 space-y-5 border-t border-border pt-6">
          {(telefono || whatsapp) && (
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-lead">
              {telefono && (
                <li>
                  <a href={telefono.href} className="link inline-flex min-h-11 items-center">
                    {telefono.texto}
                  </a>
                </li>
              )}
              {whatsapp && (
                <li>
                  <a
                    href={whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link inline-flex min-h-11 items-center gap-2"
                  >
                    <IconoWhatsApp />
                    {UI.contacto.whatsapp}
                    <span className="sr-only"> {UI.nuevaPestana}</span>
                  </a>
                </li>
              )}
            </ul>
          )}
          {cta && <BotonCta cta={cta} anclaEnB2B anchoCompleto />}
        </div>
      </div>
    </Sheet>
  )
}
