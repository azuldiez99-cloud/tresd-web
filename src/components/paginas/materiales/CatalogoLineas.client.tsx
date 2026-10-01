'use client'

import { useSearchParams } from 'next/navigation'
import { type MouseEvent, useEffect, useMemo, useState } from 'react'

import { DialogoBase } from '@/components/ui/DialogoBase.client'
import { type LineaCatalogo, type PlacaCatalogo, placaDeLaUrl, urlDePlaca } from '@/lib/catalogo'
import { UI } from '@/lib/ui-strings'
import { buildWhatsAppUrl } from '@/lib/whatsapp'

import { FichaPlaca } from './FichaPlaca.client'
import { LineaNav } from './LineaNav.client'
import { LineaSection } from './LineaSection'

export type TextosCatalogo = {
  ctaConsulta: string
  rotuloUsos: string
  rotuloCombinaciones: string
  /** "Pedir corte en este material" (D-050); vacío o sin la página del taller, no se muestra. */
  ctaCorte?: string | null
}

type Props = {
  lineas: LineaCatalogo[]
  /** Número y plantilla de WhatsApp ({nombre}, {linea}); null si no está confirmado. */
  whatsapp: { numero: string; plantilla: string | null } | null
  textos: TextosCatalogo
  mostrarAvisos: boolean
  ruta: string
  /** Ruta del servicio de taller, si está publicado (null: la ficha no ofrece el corte). */
  rutaTaller?: string | null
}

/**
 * Catálogo por línea (docs/06 §8, D-048): una sección por línea con su franja de texturas, la
 * columna de puntos y la ficha. La placa abierta vive en la URL (`?placa=`): se comparte, el home
 * enlaza así y el botón atrás la cierra (abrir y saltar a una combinación suman una entrada al
 * historial; las flechas de la ficha, no). Lee la URL, así que va dentro de un `<Suspense>` cuyo
 * fallback es `CatalogoLineasVista` con `slug={null}`: el HTML estático trae todas las líneas.
 */
export function CatalogoLineas(props: Props) {
  return <CatalogoLineasVista {...props} slug={placaDeLaUrl(useSearchParams())} />
}

/** El catálogo con la placa `slug` abierta (null: ninguna), sin leer la URL. */
export function CatalogoLineasVista({
  lineas,
  whatsapp,
  textos,
  mostrarAvisos,
  ruta,
  rutaTaller = null,
  slug,
}: Props & { slug: string | null }) {
  const todas = useMemo(() => lineas.flatMap((l) => l.placas), [lineas])
  const porSlug = useMemo(() => new Map(todas.map((p) => [p.slug, p])), [todas])

  const indice = todas.findIndex((p) => p.slug === slug)
  const abierta = indice >= 0 ? todas[indice] : undefined
  // La última placa abierta sigue montada mientras el diálogo se desvanece.
  const [ultima, setUltima] = useState(abierta)
  if (abierta && abierta !== ultima) setUltima(abierta)
  const mostrada = abierta ?? ultima

  const navegar = (destino: string | null, modo: 'push' | 'replace' = 'push') => {
    const url = urlDePlaca(ruta, destino)
    if (modo === 'push') window.history.pushState(null, '', url)
    else window.history.replaceState(null, '', url)
  }
  const abrir = (destino: string) => navegar(destino)
  const abrirDesdeLink = (e: MouseEvent<HTMLAnchorElement>, destino: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    navegar(destino)
  }
  const mover = (paso: number) => {
    const destino = todas[(indice + paso + todas.length) % todas.length]
    if (destino) navegar(destino.slug, 'replace')
  }

  // Flechas mientras la ficha está abierta (el resto de la página está inerte).
  useEffect(() => {
    if (!abierta) return
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
      e.preventDefault()
      document
        .getElementById(e.key === 'ArrowRight' ? 'placa-siguiente' : 'placa-anterior')
        ?.click()
    }
    document.addEventListener('keydown', alTeclear)
    return () => document.removeEventListener('keydown', alTeclear)
  }, [abierta])

  return (
    <>
      <LineaNav lineas={lineas} />
      {lineas.map((l, i) => (
        <LineaSection key={l.slug} linea={l} prioridad={i === 0} onAbrir={abrir} />
      ))}

      <DialogoBase
        variante="completo"
        abierto={Boolean(abierta)}
        onCerrar={() => navegar(null)}
        titulo={mostrada?.nombre ?? ''}
      >
        {mostrada && (
          <>
            <FichaPlaca
              placa={mostrada}
              whatsapp={
                whatsapp
                  ? buildWhatsAppUrl(whatsapp.numero, whatsapp.plantilla, {
                      nombre: mostrada.nombre,
                      linea: mostrada.linea?.nombre ?? '',
                    })
                  : null
              }
              textos={textos}
              mostrarAvisos={mostrarAvisos}
              combinaciones={mostrada.combinaciones
                .map((s) => porSlug.get(s))
                .filter((p): p is PlacaCatalogo => Boolean(p))}
              hrefPlaca={(s) => urlDePlaca(ruta, s)}
              onAbrir={abrirDesdeLink}
              hrefCorte={
                rutaTaller && textos.ctaCorte
                  ? `${rutaTaller}?placa=${encodeURIComponent(mostrada.slug)}#pedir`
                  : null
              }
            />
            {todas.length > 1 && indice >= 0 && (
              <div className="ficha-placa-pie">
                <p aria-live="polite" className="text-medida text-fg-muted">
                  {UI.visor.posicion(indice + 1, todas.length)}
                </p>
                <div className="flex gap-2">
                  <button
                    id="placa-anterior"
                    type="button"
                    aria-label={UI.anterior}
                    onClick={() => mover(-1)}
                    className="carril-boton"
                  >
                    <span aria-hidden="true">←</span>
                  </button>
                  <button
                    id="placa-siguiente"
                    type="button"
                    aria-label={UI.siguiente}
                    onClick={() => mover(1)}
                    className="carril-boton"
                  >
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </DialogoBase>
    </>
  )
}
