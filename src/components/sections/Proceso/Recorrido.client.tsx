'use client'

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react'

import { Container, formatearIndice, Heading, Media, Text } from '@/components/ui'
import type { MediaData } from '@/lib/media'
import { useMediaQuery, useReducedMotion } from '@/lib/motion/useReducedMotion'
import { CONSULTA } from '@/lib/motion/preferencias'
import { acotar, alScrollear, progresoFijado } from '@/lib/motion/scroll'

export type Paso = { id: string; titulo: string; frase: string | null; imagen: MediaData | null }

type Props = { pasos: Paso[]; encabezado: ReactNode; mostrarAvisos: boolean }

/** En mobile y tablet, un paso se completa cuando su número cruza esta altura de la pantalla. */
const LIMITE_MOBILE = 0.6

/**
 * Proceso (docs/06 §4.8, docs/07 §3): una línea de cota une los pasos y se dibuja con el scroll;
 * cada paso muestra su imagen y su frase cuando la línea lo alcanza.
 * - Desktop con alto suficiente: el escenario queda fijo y el scroll hace avanzar la línea (va y
 *   vuelve con el scroll). La sección mide su escenario más un tramo por paso, no más.
 * - Mobile y tablet: lista vertical; la línea baja por la izquierda y lo alcanzado queda visible.
 * - Movimiento reducido o sin JS: todo visible y la línea completa, sin escena fija.
 */
export function Recorrido({ pasos, encabezado, mostrarAvisos }: Props) {
  const reducido = useReducedMotion()
  const fija = useMediaQuery(CONSULTA.escenaFija)
  const escena = useRef<HTMLDivElement>(null)
  const trazos = useRef<(HTMLSpanElement | null)[]>([])
  const marcas = useRef<(HTMLLIElement | null)[]>([])
  // Índice del último paso alcanzado. Del servidor sale todo visible.
  const [alcanzado, setAlcanzado] = useState(pasos.length - 1)
  const total = pasos.length
  // Con movimiento reducido todo queda visible, sin importar el scroll.
  const hasta = reducido ? total - 1 : alcanzado

  useEffect(() => {
    const dibujar = (i: number, valor: number) =>
      trazos.current[i]?.style.setProperty('--trazo', String(valor))

    if (reducido) {
      for (let i = 0; i < total; i++) dibujar(i, 1)
      return
    }

    if (fija) {
      const actualizar = () => {
        const r = escena.current?.getBoundingClientRect()
        if (!r) return
        const avance = progresoFijado(r.top, r.height, window.innerHeight) * (total - 1)
        for (let i = 0; i < total - 1; i++) dibujar(i, acotar(avance - i, 0, 1))
        setAlcanzado(Math.floor(avance + 1e-3))
      }
      actualizar()
      return alScrollear(actualizar)
    }

    // Mobile y tablet: lo alcanzado queda (no se vuelve a ocultar al subir).
    const maximos = Array.from({ length: total }, () => 0)
    let ultimo = -1
    const actualizar = () => {
      const limite = window.innerHeight * LIMITE_MOBILE
      marcas.current.forEach((li, i) => {
        if (!li) return
        const r = li.getBoundingClientRect()
        if (r.top < limite) ultimo = Math.max(ultimo, i)
        maximos[i] = Math.max(maximos[i]!, acotar((limite - r.top) / r.height, 0, 1))
        dibujar(i, maximos[i]!)
      })
      setAlcanzado(ultimo)
    }
    actualizar()
    return alScrollear(actualizar)
  }, [reducido, fija, total])

  return (
    <div
      ref={escena}
      className="proceso"
      data-fija={(fija && !reducido) || undefined}
      style={{ '--pasos': total } as CSSProperties}
    >
      <div className="proceso-escenario">
        <Container>
          {encabezado}
          <ol className="proceso-pasos">
            {pasos.map((paso, i) => (
              <li
                key={paso.id}
                ref={(el) => {
                  marcas.current[i] = el
                }}
                className="proceso-paso"
                data-estado={i <= hasta ? 'hecho' : 'pendiente'}
              >
                <span aria-hidden="true" className="proceso-numero">
                  {formatearIndice(i + 1)}
                </span>
                <span aria-hidden="true" className="proceso-linea">
                  {i < total - 1 && (
                    <span
                      ref={(el) => {
                        trazos.current[i] = el
                      }}
                      className="proceso-trazo"
                    />
                  )}
                </span>
                <div className="proceso-texto">
                  <Heading as="h3" tamano="h4">
                    {paso.titulo}
                  </Heading>
                  {paso.frase && (
                    <Text tono="suave" className="proceso-frase mt-2">
                      {paso.frase}
                    </Text>
                  )}
                </div>
                {paso.imagen && (
                  <div className="proceso-imagen">
                    <Media
                      media={paso.imagen}
                      ratio={{ base: '3/2', lg: '4/5' }}
                      sizes="(min-width: 64rem) 18vw, 80vw"
                      mostrarAviso={mostrarAvisos}
                    />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </Container>
      </div>
    </div>
  )
}
