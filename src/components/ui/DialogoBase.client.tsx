'use client'

import { type ReactNode, useEffect, useId, useRef } from 'react'

import { cn } from '@/lib/cn'
import type { Tema } from '@/lib/design/contrast'
import { UI } from '@/lib/ui-strings'

export type DialogoBaseProps = {
  /** Para ria-controls del botón que lo abre. */
  id?: string
  abierto: boolean
  /** Se llama con Esc, con el botón Cerrar o con un clic fuera del panel. */
  onCerrar: () => void
  titulo: string
  /** El título sigue existiendo para lectores de pantalla, pero no se ve. */
  ocultarTitulo?: boolean
  tema?: Tema
  className?: string
  children: ReactNode
}

type Props = DialogoBaseProps & { variante: 'modal' | 'derecha' | 'abajo' | 'completo' }

/**
 * `<dialog>` nativo con `showModal()`: el navegador atrapa el foco, cierra con Esc, deja inerte el
 * resto de la página y lo pone por encima de todo (docs/10 §1.2). Al cerrar, el foco vuelve al
 * elemento que lo abrió.
 */
export function DialogoBase({
  id,
  abierto,
  onCerrar,
  titulo,
  ocultarTitulo = false,
  tema = 'crema',
  variante,
  className,
  children,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const disparador = useRef<HTMLElement | null>(null)
  const tituloId = useId()

  // Sincroniza el estado de React con la API del navegador (no deriva estado).
  useEffect(() => {
    const dialogo = ref.current
    if (!dialogo) return
    if (abierto && !dialogo.open) {
      disparador.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null
      dialogo.showModal()
    } else if (!abierto && dialogo.open) {
      dialogo.close()
    }
  }, [abierto])

  const alCerrar = () => {
    if (abierto) onCerrar()
    disparador.current?.focus()
    disparador.current = null
  }

  return (
    <dialog
      ref={ref}
      id={id}
      aria-labelledby={tituloId}
      data-variante={variante}
      data-theme={tema}
      className={cn('dialogo', className)}
      onClose={alCerrar}
      // El panel ocupa todo el <dialog>: un clic cuyo destino es el <dialog> mismo cayó en el fondo.
      onClick={(evento) => {
        if (evento.target === evento.currentTarget) onCerrar()
      }}
    >
      <div className="flex min-h-full flex-col">
        <div className="flex items-start justify-between gap-4 px-5 pt-5 md:px-8 md:pt-8">
          <h2 id={tituloId} className={cn('text-h3', ocultarTitulo && 'sr-only')}>
            {titulo}
          </h2>
          <button
            type="button"
            onClick={onCerrar}
            aria-label={UI.cerrar}
            className="-mt-2 -mr-2 ml-auto flex size-11 shrink-0 items-center justify-center rounded-control text-fg-heading"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <path d="M5 5l10 10M15 5L5 15" />
            </svg>
          </button>
        </div>
        <div className="flex-1 px-5 pt-4 pb-6 md:px-8 md:pb-8">{children}</div>
      </div>
    </dialog>
  )
}
