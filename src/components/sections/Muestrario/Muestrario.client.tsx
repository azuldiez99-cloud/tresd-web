'use client'

import { useEffect, useRef, useState } from 'react'

import { coincide, prefiereMovimientoReducido } from '@/lib/motion/preferencias'
import { useReducedMotion } from '@/lib/motion/useReducedMotion'
import {
  acercar,
  type ChipMuestra,
  copiasNecesarias,
  envolver,
  REANUDAR_TRAS_ARRASTRE_MS,
  VELOCIDAD_MUESTRARIO,
} from '@/lib/muestrario'
import { UI } from '@/lib/ui-strings'

import { MuestrarioRow } from './MuestrarioRow'

/** Puntero con hover real (mouse o trackpad): el muestrario se mueve solo con el mouse adentro. */
const CONSULTA_PUNTERO_FINO = '(hover: hover) and (pointer: fine)'

/** Recorrido mínimo del dedo para que un toque cuente como arrastre y no como tap. */
const UMBRAL_ARRASTRE = 6

/** Constante de tiempo (ms) del corrimiento que trae a la vista una ficha enfocada con el teclado. */
const CORRECCION_MS = 90

/** Estado de una fila entre frames (fuera de React: se escribe 60 veces por segundo). */
type EstadoFila = {
  ventana: HTMLElement
  pista: HTMLElement
  sentido: -1 | 1
  /** Posición de la pista en px (ver `envolver`). */
  x: number
  /** Velocidad actual en px/s, con signo. */
  v: number
  /** Ancho de una copia de la lista, con el espacio hasta la siguiente. */
  ancho: number
  /** Motivos por los que la fila no avanza (hover o foco en una ficha, arrastre). */
  pausas: Set<'hover' | 'foco' | 'arrastre'>
  /** Corrimiento que falta aplicar para mostrar la ficha enfocada. */
  pendiente: number
  /** Con foco adentro la pista no se envuelve: la ficha enfocada es de la copia real. */
  fijada: boolean
  reanudar?: ReturnType<typeof setTimeout>
  moviendose: boolean
}

type Props = { filas: ChipMuestra[][] }

/**
 * Las filas del muestrario y su movimiento (Paso 5.2d): un solo requestAnimationFrame para todas,
 * que se apaga cuando están quietas, fuera de pantalla o con la pestaña oculta. La velocidad sube y
 * baja con una rampa (`acercar`); la pista se mueve solo con `transform`.
 *
 * - Mouse: quietas hasta que el puntero entra en la sección; hover o foco en una ficha frena su fila.
 * - Touch: se mueven solas mientras la sección está a la vista; se arrastran con el dedo y retoman a
 *   los 2 s de soltar.
 * - Movimiento reducido o sin JS: carriles con scroll manual (lo resuelve el CSS sin `data-animado`).
 */
export function MuestrarioFilas({ filas }: Props) {
  const raiz = useRef<HTMLDivElement>(null)
  const reducido = useReducedMotion()
  const [copias, setCopias] = useState<number[]>(() => filas.map(() => 3))

  useEffect(() => {
    const el = raiz.current
    // Durante la hidratación el hook todavía vale false: se consulta también la preferencia real.
    if (!el || reducido || prefiereMovimientoReducido()) return
    const seccion = el.closest('section') ?? el

    const estados: EstadoFila[] = [...el.querySelectorAll<HTMLElement>('[data-fila]')].map(
      (ventana) => ({
        ventana,
        pista: ventana.querySelector<HTMLElement>('[data-pista]')!,
        sentido: ventana.dataset.fila === '1' ? 1 : -1,
        x: 0,
        v: 0,
        ancho: 0,
        pausas: new Set(),
        pendiente: 0,
        fijada: false,
        moviendose: false,
      }),
    )

    let tactil = !coincide(CONSULTA_PUNTERO_FINO)
    let dentro = false
    let aLaVista = false
    let paginaVisible = !document.hidden
    let raf = 0
    let ultimo = 0

    const pintar = (f: EstadoFila) => {
      f.pista.style.transform = `translate3d(${f.x}px, 0, 0)`
      const moviendose = f.v !== 0 || f.pendiente !== 0
      if (moviendose !== f.moviendose) {
        f.moviendose = moviendose
        f.pista.style.willChange = moviendose ? 'transform' : ''
      }
    }

    const objetivo = (f: EstadoFila) =>
      aLaVista && paginaVisible && (tactil || dentro) && f.pausas.size === 0
        ? VELOCIDAD_MUESTRARIO * f.sentido
        : 0

    const frame = (t: number) => {
      // Un salto largo (pestaña que vuelve, frame perdido) no debe teletransportar la fila.
      const dt = ultimo ? Math.min(t - ultimo, 64) : 16
      ultimo = t
      let seguir = false
      for (const f of estados) {
        const meta = objetivo(f)
        f.v = acercar(f.v, meta, dt)
        f.x += (f.v * dt) / 1000
        if (f.pendiente !== 0) {
          const paso = f.pendiente * (1 - Math.exp(-dt / CORRECCION_MS))
          f.x += paso
          f.pendiente = Math.abs(f.pendiente - paso) < 0.5 ? 0 : f.pendiente - paso
        }
        if (!f.fijada) f.x = envolver(f.x, f.ancho)
        pintar(f)
        if (f.v !== 0 || meta !== 0 || f.pendiente !== 0) seguir = true
      }
      if (seguir) raf = requestAnimationFrame(frame)
      else {
        raf = 0
        ultimo = 0
      }
    }

    const despertar = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }

    /** Fuera de pantalla o con la pestaña oculta: nada corre; al volver, arranca desde 0. */
    const detener = () => {
      cancelAnimationFrame(raf)
      raf = 0
      ultimo = 0
      for (const f of estados) {
        f.v = 0
        pintar(f)
      }
    }

    const actualizar = () => (aLaVista && paginaVisible ? despertar() : detener())

    // ── Medidas: ancho de una copia y copias necesarias para cubrir la fila ──
    const medir = () => {
      const necesarias = estados.map((f) => {
        const copia = f.pista.firstElementChild as HTMLElement | null
        const anterior = f.ancho
        f.ancho = copia?.offsetWidth ?? 0
        // Conserva la fase si cambia el tamaño de las fichas (120 ↔ 160 px).
        if (anterior && f.ancho && anterior !== f.ancho) f.x = (f.x / anterior) * f.ancho
        if (!f.fijada) f.x = envolver(f.x, f.ancho)
        pintar(f)
        return copiasNecesarias(f.ancho, f.ventana.clientWidth)
      })
      setCopias((actuales) =>
        necesarias.every((n, i) => n === actuales[i]) ? actuales : necesarias,
      )
    }

    // La copia real arranca donde la dejaba el carril sin animación (con el margen de la página):
    // al activar el movimiento no salta nada.
    const margenes = estados.map(
      (f) => parseFloat(getComputedStyle(f.ventana).paddingInlineStart) || 0,
    )
    el.dataset.animado = ''
    estados.forEach((f, i) => {
      f.ancho = (f.pista.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0
      f.x = envolver((margenes[i] ?? 0) - f.ancho, f.ancho)
    })
    medir()

    const redimension = new ResizeObserver(medir)
    for (const f of estados) {
      redimension.observe(f.ventana)
      const copia = f.pista.firstElementChild
      if (copia) redimension.observe(copia)
    }

    // ── Visibilidad: la sección en pantalla y la pestaña al frente ──
    const observador = new IntersectionObserver(([entrada]) => {
      aLaVista = entrada?.isIntersecting ?? false
      actualizar()
    })
    observador.observe(seccion)
    const alCambiarPestana = () => {
      paginaVisible = !document.hidden
      actualizar()
    }
    document.addEventListener('visibilitychange', alCambiarPestana)

    const puntero = window.matchMedia(CONSULTA_PUNTERO_FINO)
    const alCambiarPuntero = () => {
      tactil = !puntero.matches
      despertar()
    }
    puntero.addEventListener('change', alCambiarPuntero)

    // ── Mouse en la sección ──
    const alEntrar = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      dentro = true
      despertar()
    }
    const alSalir = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      dentro = false
      despertar()
    }
    seccion.addEventListener('pointerenter', alEntrar)
    seccion.addEventListener('pointerleave', alSalir)

    const limpiezas: (() => void)[] = []
    for (const f of estados) {
      const { ventana } = f
      const pausar = (motivo: 'hover' | 'foco' | 'arrastre', si: boolean) => {
        if (si) f.pausas.add(motivo)
        else f.pausas.delete(motivo)
        despertar()
      }

      // Hover en una ficha: la fila frena con la misma rampa; al salir de la ficha, retoma.
      const alPasar = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return
        pausar('hover', Boolean((e.target as Element).closest('[data-chip]')))
      }
      const alDejar = () => pausar('hover', false)

      // Foco con el teclado: la fila se detiene en el acto y la ficha queda entera a la vista.
      const alEnfocar = (e: FocusEvent) => {
        const chip = (e.target as Element).closest<HTMLElement>('[data-chip]')
        if (!chip) return
        f.v = 0
        f.fijada = true
        f.pausas.add('foco')
        const caja = ventana.getBoundingClientRect()
        const ficha = chip.getBoundingClientRect()
        const borde = Math.min(Math.max(caja.width * 0.08, 32), 96) + 8
        // El corrimiento se calcula desde donde está ahora (reemplaza uno anterior sin terminar).
        const desde = ficha.left - caja.left
        const hasta = desde + ficha.width
        if (desde < borde) f.pendiente = borde - desde
        else if (hasta > caja.width - borde) f.pendiente = caja.width - borde - hasta
        else f.pendiente = 0
        despertar()
      }
      const alDesenfocar = (e: FocusEvent) => {
        if (ventana.contains(e.relatedTarget as Node | null)) return
        f.fijada = false
        pausar('foco', false)
      }

      // Arrastre con el dedo (touch-action: pan-y en el CSS: el scroll vertical sigue siendo nativo).
      let toque: { id: number; inicio: number; ultimo: number; arrastrando: boolean } | null = null
      let anularClic = false
      const alTocar = (e: PointerEvent) => {
        if (e.pointerType === 'mouse' || !e.isPrimary) return
        toque = { id: e.pointerId, inicio: e.clientX, ultimo: e.clientX, arrastrando: false }
        // Si el arrastre anterior no generó clic, el siguiente tap no se anula.
        anularClic = false
        clearTimeout(f.reanudar)
      }
      const alMover = (e: PointerEvent) => {
        if (!toque || e.pointerId !== toque.id) return
        if (!toque.arrastrando && Math.abs(e.clientX - toque.inicio) > UMBRAL_ARRASTRE) {
          toque.arrastrando = true
          f.v = 0
          f.pausas.add('arrastre')
          ventana.setPointerCapture(e.pointerId)
        }
        if (toque.arrastrando) {
          f.x = envolver(f.x + e.clientX - toque.ultimo, f.ancho)
          pintar(f)
        }
        toque.ultimo = e.clientX
      }
      const alSoltar = (e: PointerEvent) => {
        if (!toque || e.pointerId !== toque.id) return
        if (toque.arrastrando) {
          anularClic = e.type === 'pointerup'
          f.reanudar = setTimeout(() => pausar('arrastre', false), REANUDAR_TRAS_ARRASTRE_MS)
        }
        toque = null
      }
      // Soltar después de arrastrar no abre la ficha que quedó debajo del dedo.
      const alClic = (e: MouseEvent) => {
        if (!anularClic) return
        anularClic = false
        e.preventDefault()
        e.stopPropagation()
      }

      ventana.addEventListener('pointerover', alPasar)
      ventana.addEventListener('pointerleave', alDejar)
      ventana.addEventListener('focusin', alEnfocar)
      ventana.addEventListener('focusout', alDesenfocar)
      ventana.addEventListener('pointerdown', alTocar)
      ventana.addEventListener('pointermove', alMover)
      ventana.addEventListener('pointerup', alSoltar)
      ventana.addEventListener('pointercancel', alSoltar)
      ventana.addEventListener('click', alClic, true)
      limpiezas.push(() => {
        clearTimeout(f.reanudar)
        ventana.removeEventListener('pointerover', alPasar)
        ventana.removeEventListener('pointerleave', alDejar)
        ventana.removeEventListener('focusin', alEnfocar)
        ventana.removeEventListener('focusout', alDesenfocar)
        ventana.removeEventListener('pointerdown', alTocar)
        ventana.removeEventListener('pointermove', alMover)
        ventana.removeEventListener('pointerup', alSoltar)
        ventana.removeEventListener('pointercancel', alSoltar)
        ventana.removeEventListener('click', alClic, true)
      })
    }

    return () => {
      cancelAnimationFrame(raf)
      redimension.disconnect()
      observador.disconnect()
      document.removeEventListener('visibilitychange', alCambiarPestana)
      puntero.removeEventListener('change', alCambiarPuntero)
      seccion.removeEventListener('pointerenter', alEntrar)
      seccion.removeEventListener('pointerleave', alSalir)
      for (const limpiar of limpiezas) limpiar()
      delete el.dataset.animado
      for (const f of estados) {
        f.pista.style.transform = ''
        f.pista.style.willChange = ''
      }
    }
  }, [reducido])

  return (
    <div ref={raiz} className="muestrario-filas">
      {filas.map((chips, i) => (
        <MuestrarioRow
          key={i}
          chips={chips}
          sentido={i % 2 === 0 ? -1 : 1}
          copias={copias[i] ?? 3}
          etiqueta={UI.muestrario.fila(i + 1)}
        />
      ))}
    </div>
  )
}
