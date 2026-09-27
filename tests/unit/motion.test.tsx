import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

import { act, cleanup, render, screen } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'

import { ParallaxMedia } from '@/components/motion/ParallaxMedia'
import { Reveal } from '@/components/motion/Reveal.client'
import type { MediaData } from '@/lib/media'
import { desplazarCarril, progresoDeCruce } from '@/lib/motion/scroll'
import { CURVA, DURACION, ESCALONADO_MS, PARALLAX_RECORRIDO } from '@/lib/motion/tokens'

const leer = (archivo: string) => readFileSync(path.join(process.cwd(), archivo), 'utf8')
const tokensCss = leer('src/styles/tokens.css')
const globalsCss = leer('src/styles/globals.css')

function valorCss(variable: string): string {
  const coincidencia = tokensCss.match(new RegExp(`${variable}:\\s*([^;]+);`))
  if (!coincidencia?.[1]) throw new Error(`Falta ${variable} en tokens.css`)
  return coincidencia[1].trim()
}

describe('tokens de movimiento', () => {
  it('el espejo en JS coincide con tokens.css', () => {
    expect(valorCss('--dur-fast')).toBe(`${DURACION.rapida}ms`)
    expect(valorCss('--dur-base')).toBe(`${DURACION.base}ms`)
    expect(valorCss('--dur-slow')).toBe(`${DURACION.lenta}ms`)
    expect(valorCss('--dur-slower')).toBe(`${DURACION.muyLenta}ms`)
    expect(valorCss('--ease-out')).toBe(CURVA.salida)
    expect(valorCss('--ease-in-out')).toBe(CURVA.entradaSalida)
    expect(valorCss('--ease-in')).toBe(CURVA.entrada)
    expect(valorCss('--motion-escalonado')).toBe(`${ESCALONADO_MS}ms`)
    expect(Number(valorCss('--parallax-recorrido'))).toBe(PARALLAX_RECORRIDO)
  })

  it('respeta los límites de docs/07: parallax ≤ 8 %, desplazamientos de 8 a 24 px', () => {
    expect(PARALLAX_RECORRIDO).toBeLessThanOrEqual(0.08)
    const desplazamiento = Number.parseFloat(valorCss('--motion-desplazamiento')) * 16
    expect(desplazamiento).toBeGreaterThanOrEqual(8)
    expect(desplazamiento).toBeLessThanOrEqual(24)
  })
})

describe('propiedades animadas (docs/07 §4)', () => {
  // Movimiento: transform, opacity, clip-path. Además cambios de color (hover, foco) y las
  // propiedades discretas que permiten animar la salida de un <dialog>. Nunca layout.
  const PERMITIDAS_EN_TRANSICION = new Set([
    'transform',
    'opacity',
    'clip-path',
    'color',
    'background-color',
    'border-color',
    'outline-color',
    'text-decoration-color',
    'text-decoration-thickness',
    'overlay',
    'display',
    'visibility',
  ])
  const sinComentarios = globalsCss.replace(/\/\*[\s\S]*?\*\//g, '')

  const partirPorComas = (valor: string) => {
    const partes: string[] = []
    let nivel = 0
    let actual = ''
    for (const caracter of valor) {
      if (caracter === '(') nivel++
      if (caracter === ')') nivel--
      if (caracter === ',' && nivel === 0) {
        partes.push(actual)
        actual = ''
      } else actual += caracter
    }
    return [...partes, actual].map((p) => p.trim()).filter(Boolean)
  }

  it('las transiciones de globals.css no tocan propiedades de layout', () => {
    const propiedades = [...sinComentarios.matchAll(/transition(-property)?\s*:\s*([^;{}]+);/g)]
      .flatMap(([, soloPropiedad, valor]) =>
        partirPorComas(valor ?? '').map((item) =>
          soloPropiedad ? item : (item.split(/\s+/)[0] ?? ''),
        ),
      )
      .filter((p) => p !== 'none')
    expect(propiedades.length).toBeGreaterThan(10)
    expect(propiedades.filter((p) => !PERMITIDAS_EN_TRANSICION.has(p))).toEqual([])
  })

  it('los keyframes animan solo transform, opacity o clip-path', () => {
    const cuerpos = [...sinComentarios.matchAll(/@keyframes\s+[\w-]+\s*\{([\s\S]*?\})\s*\}/g)]
    expect(cuerpos.length).toBeGreaterThan(0)
    const propiedades = cuerpos.flatMap(([, cuerpo]) =>
      [...(cuerpo ?? '').matchAll(/([a-z-]+)\s*:/g)].map(([, p]) => p),
    )
    expect(new Set(propiedades)).toEqual(new Set(['transform']))
  })

  it('ningún componente usa transition-all, transiciones arbitrarias ni animaciones inline', () => {
    const archivos = readdirSync(path.join(process.cwd(), 'src'), { recursive: true })
      .map(String)
      .filter((f) => f.endsWith('.tsx') && !f.includes('(payload)'))
    expect(archivos.length).toBeGreaterThan(20)
    const infractores = archivos.filter((f) =>
      /transition-(all|\[)|animate-\[|transition:\s*['"]?all/.test(leer(path.join('src', f))),
    )
    expect(infractores).toEqual([])
  })
})

describe('progresoDeCruce', () => {
  it('va de 0 (asoma por abajo) a 1 (sale por arriba), como view() en CSS', () => {
    expect(progresoDeCruce(800, 400, 800)).toBe(0)
    expect(progresoDeCruce(-400, 400, 800)).toBe(1)
    expect(progresoDeCruce(200, 400, 800)).toBe(0.5)
    expect(progresoDeCruce(5000, 400, 800)).toBe(0)
    expect(progresoDeCruce(-5000, 400, 800)).toBe(1)
  })
})

// jsdom no implementa matchMedia, IntersectionObserver ni el layout.
const conMovimientoReducido = (reducido: boolean) =>
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('reduce') ? reducido : false,
    media: query,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
  }))

class ObserverFalso {
  static instancias: ObserverFalso[] = []
  observados = new Set<Element>()
  constructor(public avisar: IntersectionObserverCallback) {
    ObserverFalso.instancias.push(this)
  }
  observe(el: Element) {
    this.observados.add(el)
  }
  unobserve(el: Element) {
    this.observados.delete(el)
  }
  disconnect() {
    this.observados.clear()
  }
  /** Simula que el elemento entró entero a la pantalla. */
  static entrar(el: Element) {
    const observer = ObserverFalso.instancias.find((o) => o.observados.has(el))
    if (!observer) throw new Error('El elemento no está observado')
    const entrada = {
      target: el,
      isIntersecting: true,
      intersectionRatio: 1,
      intersectionRect: { height: 300 },
      rootBounds: { height: 800 },
    } as unknown as IntersectionObserverEntry
    observer.avisar([entrada], observer as unknown as IntersectionObserver)
  }
}

function ubicarEn(top: number) {
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
    top,
    bottom: top + 300,
    height: 300,
  } as DOMRect)
}

describe('Reveal', () => {
  beforeAll(() => {
    vi.stubGlobal('IntersectionObserver', ObserverFalso)
  })

  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
  })

  it('el HTML del servidor es visible: sin JS nada queda oculto', () => {
    const html = renderToStaticMarkup(
      <Reveal>
        <p>Contenido</p>
      </Reveal>,
    )
    expect(html).toContain('data-reveal-tipo="subir"')
    expect(html).not.toContain('data-reveal=')
  })

  it('lo que ya está en pantalla al hidratar no se oculta (no parpadea, no demora el LCP)', () => {
    ubicarEn(100)
    render(<Reveal>Visible</Reveal>)
    expect(screen.getByText('Visible').dataset.reveal).toBeUndefined()
  })

  it('lo que está debajo de la pantalla se oculta y aparece al entrar', () => {
    ubicarEn(2000)
    render(<Reveal>Abajo</Reveal>)
    const bloque = screen.getByText('Abajo')
    expect(bloque.dataset.reveal).toBe('oculto')
    act(() => ObserverFalso.entrar(bloque))
    expect(bloque.dataset.reveal).toBe('visible')
  })

  it('si el usuario pasa de largo sin que llegue a intersectar, al quedar arriba se muestra', async () => {
    ubicarEn(2000)
    render(<Reveal>Pasado</Reveal>)
    const bloque = screen.getByText('Pasado')
    expect(bloque.dataset.reveal).toBe('oculto')
    // Scroll rápido: el bloque salta de abajo a arriba de la pantalla sin cruzarla.
    ubicarEn(-900)
    await act(async () => {
      window.dispatchEvent(new Event('scroll'))
      await new Promise((r) => requestAnimationFrame(() => r(null)))
    })
    expect(bloque.dataset.reveal).toBe('visible')
  })

  it('escalonado y orden: los atributos y el retraso que usa el CSS', () => {
    ubicarEn(100)
    const { container } = render(
      <Reveal as="ul" escalonado orden={2}>
        <li>a</li>
        <li>b</li>
      </Reveal>,
    )
    const lista = container.firstElementChild as HTMLElement
    expect(lista.tagName).toBe('UL')
    expect(lista.dataset.revealEscalonado).toBe('true')
    expect(lista.style.getPropertyValue('--reveal-orden')).toBe('2')
  })
})

describe('ParallaxMedia', () => {
  const imagen: MediaData = {
    url: '/api/media/file/cocina.png',
    alt: 'Cocina',
    width: 1600,
    height: 900,
    mimeType: 'image/png',
    esPlaceholder: true,
  }

  beforeEach(() => conMovimientoReducido(false))
  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  it('marco con la proporción pedida; la marca "Ejemplo" queda fuera de la capa que se mueve', () => {
    const { container } = render(
      <ParallaxMedia media={imagen} ratio="21/9" sizes="100vw" mostrarAviso />,
    )
    const marco = container.querySelector('.parallax') as HTMLElement
    expect(marco.className).toContain('aspect-21/9')
    const capa = marco.querySelector('.parallax-capa') as HTMLElement
    expect(capa.querySelector('img')).not.toBeNull()
    expect(capa.textContent).not.toContain('Ejemplo')
    expect(marco.textContent).toContain('Ejemplo')
  })

  it('un video se muestra quieto, sin parallax', () => {
    const { container } = render(
      <ParallaxMedia
        media={{ ...imagen, url: '/api/media/file/taller.mp4', mimeType: 'video/mp4' }}
        ratio="16/9"
        sizes="100vw"
      />,
    )
    expect(container.querySelector('.parallax')).toBeNull()
    expect(container.querySelector('video')).not.toBeNull()
  })

  it('la intensidad se acota a 0–1', () => {
    const { container } = render(
      <ParallaxMedia media={imagen} ratio="16/9" sizes="100vw" intensidad={3} />,
    )
    const marco = container.querySelector('.parallax') as HTMLElement
    expect(marco.style.getPropertyValue('--parallax-intensidad')).toBe('1')
  })
})

describe('desplazarCarril', () => {
  afterEach(() => vi.unstubAllGlobals())

  function carril() {
    const el = document.createElement('div')
    for (const izquierda of [0, 320]) {
      const hijo = document.createElement('div')
      Object.defineProperty(hijo, 'offsetLeft', { value: izquierda })
      el.append(hijo)
    }
    const scrollBy = vi.fn()
    el.scrollBy = scrollBy as unknown as HTMLElement['scrollBy']
    return { el, scrollBy }
  }

  it('avanza un ítem (distancia entre ítems, con el gap) con scroll suave', () => {
    conMovimientoReducido(false)
    const { el, scrollBy } = carril()
    desplazarCarril(el, 1)
    expect(scrollBy).toHaveBeenCalledWith({ left: 320, behavior: 'smooth' })
  })

  it('con movimiento reducido el salto es instantáneo', () => {
    conMovimientoReducido(true)
    const { el, scrollBy } = carril()
    desplazarCarril(el, -1)
    expect(scrollBy).toHaveBeenCalledWith({ left: -320, behavior: 'auto' })
  })
})
