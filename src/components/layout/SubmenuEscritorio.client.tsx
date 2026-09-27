'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { type MouseEvent, useEffect, useId, useRef, useState } from 'react'

import { Container, Media } from '@/components/ui'
import { IconoChevron } from '@/components/ui/iconos'
import { cn } from '@/lib/cn'
import type { ItemNav } from '@/lib/navegacion'

/** Tiempo de gracia al sacar el mouse, para poder cruzar hasta el panel sin que se cierre. */
const DEMORA_CIERRE = 180

type Props = {
  item: ItemNav
  /** Avisa al header para que no se oculte ni quede transparente con el panel abierto. */
  onCambio: (abierto: boolean) => void
}

/**
 * "Muebles a medida ▾" (docs/06 §3): botón que despliega un panel con las tipologías y una imagen
 * que cambia al pasar. Patrón disclosure (no menú ARIA): Tab recorre los links; Esc cierra y
 * devuelve el foco al botón; se abre también al pasar el mouse.
 */
export function SubmenuEscritorio({ item, onCambio }: Props) {
  const [abierto, setAbierto] = useState(false)
  // Las imágenes se montan recién al abrir la primera vez: no se descargan en cada página.
  const [montado, setMontado] = useState(false)
  const [destacado, setDestacado] = useState(0)
  const contenedor = useRef<HTMLLIElement>(null)
  const boton = useRef<HTMLButtonElement>(null)
  const temporizador = useRef<number | undefined>(undefined)
  const abiertoPorHover = useRef(0)
  const panelId = useId()
  const ruta = usePathname()

  const tipologias = item.hijos.filter((h) => h.tipologia)
  const otros = item.hijos.filter((h) => !h.tipologia)
  const activo = ruta === item.href || ruta.startsWith(`${item.href}/`)

  const cambiar = (valor: boolean) => {
    window.clearTimeout(temporizador.current)
    if (valor) setMontado(true)
    setAbierto(valor)
    onCambio(valor)
  }

  // Clic fuera del submenú: cierra.
  useEffect(() => {
    if (!abierto) return
    const alTocar = (evento: PointerEvent) => {
      if (!contenedor.current?.contains(evento.target as Node)) {
        window.clearTimeout(temporizador.current)
        setAbierto(false)
        onCambio(false)
      }
    }
    document.addEventListener('pointerdown', alTocar)
    return () => document.removeEventListener('pointerdown', alTocar)
  }, [abierto, onCambio])

  useEffect(() => () => window.clearTimeout(temporizador.current), [])

  const alClicEnPanel = (evento: MouseEvent) => {
    if ((evento.target as HTMLElement).closest('a')) cambiar(false)
  }

  return (
    <li
      ref={contenedor}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return
        if (!abierto) abiertoPorHover.current = Date.now()
        cambiar(true)
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse') return
        temporizador.current = window.setTimeout(() => cambiar(false), DEMORA_CIERRE)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && abierto) {
          cambiar(false)
          boton.current?.focus()
        }
      }}
      onBlur={(e) => {
        if (abierto && !contenedor.current?.contains(e.relatedTarget as Node | null)) cambiar(false)
      }}
    >
      <button
        ref={boton}
        type="button"
        aria-expanded={abierto}
        aria-controls={panelId}
        data-activo={activo || undefined}
        onClick={() => {
          // Si el mouse lo acaba de abrir, el clic no lo vuelve a cerrar.
          if (abierto && Date.now() - abiertoPorHover.current < 600) return
          cambiar(!abierto)
        }}
        className="link-nav flex min-h-11 items-center gap-1"
      >
        {item.label}
        <IconoChevron
          className={cn('transition-transform duration-(--dur-base)', abierto && 'rotate-180')}
        />
      </button>

      <div
        id={panelId}
        data-abierto={abierto}
        data-theme="crema"
        className="submenu"
        onClick={alClicEnPanel}
      >
        <Container className="grid grid-cols-12 gap-gutter py-10">
          <ul className="col-span-5 space-y-1">
            {tipologias.map((hijo, i) => (
              <li key={hijo.id}>
                <Link
                  href={hijo.href}
                  aria-current={ruta === hijo.href ? 'page' : undefined}
                  onPointerEnter={() => setDestacado(i)}
                  onFocus={() => setDestacado(i)}
                  className="submenu-link block py-1.5 text-h3"
                >
                  {hijo.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="col-span-3 flex flex-col justify-end gap-3">
            {otros.map((hijo) => (
              <li key={hijo.id}>
                <Link href={hijo.href} className="link-nav inline-flex items-center gap-2">
                  {hijo.label}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <div
            className="relative col-span-4 aspect-4/3 overflow-hidden bg-bg-alt"
            aria-hidden="true"
          >
            {montado &&
              tipologias.map(
                (hijo, i) =>
                  hijo.imagen && (
                    <Media
                      key={hijo.id}
                      media={{ ...hijo.imagen, alt: '' }}
                      ratio="4/3"
                      sizes="30vw"
                      className={cn(
                        'absolute inset-0 transition-opacity duration-(--dur-base)',
                        i === destacado ? 'opacity-100' : 'opacity-0',
                      )}
                    />
                  ),
              )}
          </div>
        </Container>
      </div>
    </li>
  )
}
