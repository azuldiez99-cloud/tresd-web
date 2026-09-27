'use client'

import { type CSSProperties, useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/cn'
import { prefiereMovimientoReducido } from '@/lib/motion/preferencias'
import { UI } from '@/lib/ui-strings'

type NavegadorConAhorro = Navigator & { connection?: { saveData?: boolean } }

/** Sin autoplay con movimiento reducido ni con ahorro de datos (docs/04 §6, docs/11 §3). */
function puedeReproducirSolo(): boolean {
  const ahorro = (navigator as NavegadorConAhorro).connection?.saveData === true
  return !prefiereMovimientoReducido() && !ahorro
}

type MediaVideoProps = {
  src: string
  tipo?: string
  poster?: string
  /** Descripción del video (alt del CMS). Vacía = decorativo. */
  etiqueta: string
  ambiental: boolean
  ancho?: number
  alto?: number
  /** Ocupa toda la caja con proporción fija del contenedor. */
  llenar: boolean
  estilo?: CSSProperties
}

export function MediaVideo({
  src,
  tipo,
  poster,
  etiqueta,
  ambiental,
  ancho,
  alto,
  llenar,
  estilo,
}: MediaVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const [reproduciendo, setReproduciendo] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!ambiental || !video || !puedeReproducirSolo()) return
    video.play().catch(() => {
      // El navegador puede bloquear el autoplay: queda el poster y el botón de reproducir.
    })
  }, [ambiental])

  const alternar = () => {
    const video = ref.current
    if (!video) return
    if (video.paused) void video.play().catch(() => undefined)
    else video.pause()
  }

  const clasesVideo = llenar ? 'absolute inset-0 h-full w-full object-cover' : 'h-auto w-full'

  if (!ambiental) {
    return (
      <video
        className={clasesVideo}
        style={estilo}
        controls
        preload="none"
        playsInline
        poster={poster}
        width={ancho}
        height={alto}
        aria-label={etiqueta || undefined}
      >
        <source src={src} type={tipo} />
      </video>
    )
  }

  return (
    <>
      <video
        ref={ref}
        className={clasesVideo}
        style={estilo}
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
        width={ancho}
        height={alto}
        aria-label={etiqueta || undefined}
        aria-hidden={etiqueta ? undefined : true}
        onPlay={() => setReproduciendo(true)}
        onPause={() => setReproduciendo(false)}
      >
        <source src={src} type={tipo} />
      </video>
      {/* WCAG 2.2.2: todo movimiento que dura más de 5 s se puede pausar. */}
      <button
        type="button"
        onClick={alternar}
        aria-label={reproduciendo ? UI.pausarVideo : UI.reproducirVideo}
        className={cn(
          'absolute right-3 bottom-3 flex size-11 items-center justify-center rounded-control',
          'bg-bg text-fg-heading',
        )}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          {reproduciendo ? (
            <path d="M7 4.5v11M13 4.5v11" strokeLinecap="round" />
          ) : (
            <path d="M6.5 4.5v11l9-5.5z" strokeLinejoin="round" />
          )}
        </svg>
      </button>
    </>
  )
}
