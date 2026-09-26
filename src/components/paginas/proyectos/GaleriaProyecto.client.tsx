'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

import { Reveal } from '@/components/motion'
import { GRILLA_MOSAICO, piezaMosaico } from '@/components/sections/MosaicoImagenes'
import { Media } from '@/components/ui'
import { DialogoBase } from '@/components/ui/DialogoBase.client'
import type { MediaData } from '@/lib/media'
import { UI } from '@/lib/ui-strings'

export type ImagenGaleria = {
  media: MediaData
  /** Rótulo del ambiente ("Cocina"), si está cargado. */
  ambiente: string | null
  epigrafe: string | null
}

type Props = {
  imagenes: ImagenGaleria[]
  /** Título del visor para lectores de pantalla (el de la sección). */
  titulo: string
  /** Aviso de imágenes ilustrativas (null si son fotos reales): también dentro del visor. */
  aviso: string | null
  mostrarAvisos: boolean
}

/** "Cocina · Bajo mesada con cajoneras": lo que haya cargado. */
const leyenda = (i: ImagenGaleria) => [i.ambiente, i.epigrafe].filter(Boolean).join(' · ')

/**
 * Galería por ambiente (docs/06 §7) en mosaico P-MOSAIC. Cada imagen abre el visor ampliado: un
 * `<dialog>` nativo a pantalla completa (foco atrapado, Esc, foco de vuelta a la miniatura), con
 * anterior/siguiente por botón o flechas del teclado y la posición anunciada.
 */
export function GaleriaProyecto({ imagenes, titulo, aviso, mostrarAvisos }: Props) {
  // El índice queda al cerrar: el visor se desvanece con la última imagen, no vacío.
  const [actual, setActual] = useState(0)
  const [abierto, setAbierto] = useState(false)
  const total = imagenes.length
  const mover = (paso: number) => setActual((i) => (i + paso + total) % total)

  // Flechas del teclado mientras el visor está abierto, tenga el foco el botón que sea (al abrir,
  // el navegador lo pone en Cerrar). El resto de la página está inerte.
  useEffect(() => {
    if (!abierto) return
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setActual((i) => (i + 1) % total)
      else if (e.key === 'ArrowLeft') setActual((i) => (i - 1 + total) % total)
      else return
      e.preventDefault()
    }
    document.addEventListener('keydown', alTeclear)
    return () => document.removeEventListener('keydown', alTeclear)
  }, [abierto, total])

  const imagen = imagenes[actual]

  return (
    <>
      <ul className={GRILLA_MOSAICO}>
        {imagenes.map((img, i) => {
          const { clases, ratio, sizes } = piezaMosaico(i)
          const texto = leyenda(img)
          return (
            <Reveal as="li" key={`${img.media.url}-${i}`} umbral={0.2} className={clases}>
              <figure>
                <button
                  type="button"
                  className="galeria-ampliar"
                  aria-label={`${UI.visor.ampliar}: ${img.media.alt || texto || UI.visor.posicion(i + 1, total)}`}
                  aria-haspopup="dialog"
                  onClick={() => {
                    setActual(i)
                    setAbierto(true)
                  }}
                >
                  <Media
                    media={img.media}
                    ratio={ratio}
                    sizes={sizes}
                    mostrarAviso={mostrarAvisos}
                  />
                </button>
                {texto && (
                  <figcaption className="mt-3 text-medida text-fg-muted">{texto}</figcaption>
                )}
              </figure>
            </Reveal>
          )
        })}
      </ul>

      <DialogoBase
        variante="completo"
        tema="carbon"
        abierto={abierto}
        onCerrar={() => setAbierto(false)}
        titulo={titulo}
        ocultarTitulo
      >
        {imagen && (
          <div className="visor">
            <div className="visor-imagen">
              <Image
                key={imagen.media.url}
                src={imagen.media.url}
                alt={imagen.media.alt}
                fill
                sizes="100vw"
                className="object-contain"
                unoptimized={imagen.media.mimeType === 'image/svg+xml'}
              />
            </div>
            <div className="visor-pie">
              <p aria-live="polite" className="text-small">
                <span className="text-medida text-fg-muted">
                  {UI.visor.posicion(actual + 1, total)}
                </span>
                {leyenda(imagen) && <span className="ml-4">{leyenda(imagen)}</span>}
                {aviso && <span className="mt-1 block text-caption text-fg-muted">{aviso}</span>}
              </p>
              {total > 1 && (
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    aria-label={UI.anterior}
                    onClick={() => mover(-1)}
                    className="carril-boton"
                  >
                    <span aria-hidden="true">←</span>
                  </button>
                  <button
                    type="button"
                    aria-label={UI.siguiente}
                    onClick={() => mover(1)}
                    className="carril-boton"
                  >
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </DialogoBase>
    </>
  )
}
