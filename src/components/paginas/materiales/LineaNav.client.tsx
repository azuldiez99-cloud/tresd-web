'use client'

import { useEffect, useState } from 'react'

import { idDeLinea } from '@/lib/catalogo'
import { UI } from '@/lib/ui-strings'

type Props = { lineas: { slug: string; nombre: string }[] }

/**
 * Columna de puntos fija a la derecha (desde 1024 px), uno por línea (D-048). Resalta la línea que
 * cruza el centro de la pantalla y solo aparece mientras se recorre el catálogo. Son anclas: el
 * desplazamiento suave (o no, con movimiento reducido) lo da el CSS de la página.
 */
export function LineaNav({ lineas }: Props) {
  const [activa, setActiva] = useState<string | null>(null)

  useEffect(() => {
    const visibles = new Set<string>()
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          const slug = (e.target as HTMLElement).dataset.linea
          if (!slug) continue
          if (e.isIntersecting) visibles.add(slug)
          else visibles.delete(slug)
        }
        setActiva(lineas.find((l) => visibles.has(l.slug))?.slug ?? null)
      },
      // Una franja en el medio de la pantalla: la línea que la cruza es la que se está mirando.
      { rootMargin: '-45% 0px -45% 0px' },
    )
    for (const l of lineas) {
      const seccion = document.getElementById(idDeLinea(l.slug))
      if (!seccion) continue
      seccion.dataset.linea = l.slug
      observador.observe(seccion)
    }
    return () => observador.disconnect()
  }, [lineas])

  return (
    <nav
      aria-label={UI.catalogo.lineas}
      className="linea-nav"
      data-visible={activa ? '' : undefined}
    >
      <ol>
        {lineas.map((l) => (
          <li key={l.slug}>
            <a
              href={`#${idDeLinea(l.slug)}`}
              aria-current={activa === l.slug ? 'location' : undefined}
              className="linea-nav-enlace"
            >
              <span className="linea-nav-nombre text-medida">{l.nombre}</span>
              <span className="linea-nav-punto" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
