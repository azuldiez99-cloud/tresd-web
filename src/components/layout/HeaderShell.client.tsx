'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useRef, useState } from 'react'

import { Container } from '@/components/ui'
import { IconoWhatsApp } from '@/components/ui/iconos'
import type { CtaResuelto } from '@/lib/links'
import type { MediaData } from '@/lib/media'
import type { ItemNav } from '@/lib/navegacion'
import { UI } from '@/lib/ui-strings'

import { BotonCta } from './BotonCta.client'
import { Logo } from './Logo'
import { MenuMobile } from './MenuMobile.client'
import { SubmenuEscritorio } from './SubmenuEscritorio.client'
import { useHeaderScroll } from './useHeaderScroll'

export type HeaderShellProps = {
  nombre: string
  logo: MediaData | null
  logoSobreOscuro: MediaData | null
  items: ItemNav[]
  cta: CtaResuelto | null
  ctaMobile?: string
  telefono: { texto: string; href: string } | null
  whatsapp: { href: string } | null
}

export function HeaderShell({
  nombre,
  logo,
  logoSobreOscuro,
  items,
  cta,
  ctaMobile,
  telefono,
  whatsapp,
}: HeaderShellProps) {
  const header = useRef<HTMLElement>(null)
  const [submenu, setSubmenu] = useState(false)
  const [menu, setMenu] = useState(false)
  const { compacto, oculto } = useHeaderScroll(header, submenu)
  const ruta = usePathname()
  const onCambioSubmenu = useCallback((abierto: boolean) => setSubmenu(abierto), [])

  // Sobre la foto del hero el header se vuelve transparente por CSS (sobreImagen.ts); compacto o
  // con el submenú abierto recupera el fondo.
  return (
    <>
      <header
        ref={header}
        className="header"
        data-theme="crema"
        data-compacto={compacto}
        data-oculto={oculto}
        data-submenu={submenu}
      >
        <div className="header-fondo" aria-hidden="true" />
        <Container className="header-contenido flex h-header items-center justify-between gap-4">
          <Link href="/" className="header-logo flex min-h-11 min-w-0 items-center">
            <Logo logo={logo} nombre={nombre} className="logo-normal h-6 xl:h-7" />
            {logoSobreOscuro && (
              <Logo
                logo={logoSobreOscuro}
                nombre={nombre}
                className="logo-sobre-imagen h-6 xl:h-7"
                diferido
              />
            )}
          </Link>

          <nav aria-label={UI.navegacionPrincipal} className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {items
                .filter((item) => !item.soloMobile)
                .map((item) =>
                  item.hijos.length > 0 ? (
                    <SubmenuEscritorio key={item.id} item={item} onCambio={onCambioSubmenu} />
                  ) : (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        aria-current={ruta === item.href ? 'page' : undefined}
                        className="link-nav"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ),
                )}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2 xl:gap-3">
            {whatsapp && (
              <a
                href={whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${UI.escribirWhatsApp} ${UI.nuevaPestana}`}
                className="hidden size-11 items-center justify-center rounded-control text-fg-heading xl:flex"
              >
                <IconoWhatsApp />
              </a>
            )}
            {cta && (
              <BotonCta
                cta={cta}
                labelMobile={ctaMobile}
                anclaEnB2B
                className="min-h-11 px-4 xl:min-h-12 xl:px-6"
              />
            )}
            <button
              type="button"
              aria-expanded={menu}
              aria-controls="menu-mobile"
              onClick={() => setMenu(true)}
              className="link-nav min-h-11 px-2 xl:hidden"
            >
              {UI.menu}
            </button>
          </div>
        </Container>
      </header>

      <MenuMobile
        id="menu-mobile"
        abierto={menu}
        onCerrar={() => setMenu(false)}
        items={items}
        cta={cta}
        telefono={telefono}
        whatsapp={whatsapp}
      />
    </>
  )
}
