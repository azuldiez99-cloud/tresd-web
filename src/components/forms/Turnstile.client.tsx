'use client'

import Script from 'next/script'
import { useEffect } from 'react'

type TurnstileGlobal = { reset: (widget?: string | HTMLElement) => void }

type Props = {
  /** Clave pública del sitio (TURNSTILE_SITE_KEY); sin clave no se muestra nada. */
  claveSitio: string | null
  /** Cambia con cada respuesta del servidor: el token se usa una sola vez y hay que pedir otro. */
  intento: unknown
}

/**
 * Widget de Cloudflare Turnstile (docs/05 §6, PH-041). "interaction-only": casi siempre es
 * invisible y solo aparece si Cloudflare necesita que la persona haga algo. Agrega al formulario el
 * campo `cf-turnstile-response`, que verifica el servidor. El script se carga recién acá, en las
 * páginas con formulario.
 */
export function Turnstile({ claveSitio, intento }: Props) {
  useEffect(() => {
    const t = (window as unknown as { turnstile?: TurnstileGlobal }).turnstile
    t?.reset()
  }, [intento])

  if (!claveSitio) return null
  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
        strategy="afterInteractive"
      />
      <div
        className="cf-turnstile mt-6"
        data-sitekey={claveSitio}
        data-language="es"
        data-appearance="interaction-only"
      />
    </>
  )
}
