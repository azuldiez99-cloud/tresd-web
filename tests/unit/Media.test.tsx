import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { Media } from '@/components/ui/Media'
import { mediaDesdeCMS, type MediaData } from '@/lib/media'
import { UI } from '@/lib/ui-strings'
import type { Media as MediaDoc } from '@/payload-types'

afterEach(cleanup)

const imagen: MediaData = {
  url: '/api/media/file/cocina.png',
  alt: 'Cocina en melamina clara con alacenas hasta el techo',
  width: 1600,
  height: 900,
  mimeType: 'image/png',
  focalX: 30,
  focalY: 60,
}

describe('Media', () => {
  it('renderiza la imagen con su alt y el sizes pedido', () => {
    render(<Media media={imagen} sizes="(min-width: 64rem) 50vw, 100vw" />)
    const img = screen.getByRole('img', { name: imagen.alt })
    expect(img.getAttribute('sizes')).toBe('(min-width: 64rem) 50vw, 100vw')
    expect(img.getAttribute('srcset')).toBeTruthy()
  })

  it('sin ratio usa las dimensiones naturales (reserva el espacio, sin CLS)', () => {
    render(<Media media={imagen} sizes="100vw" />)
    const img = screen.getByRole('img')
    expect(img.getAttribute('width')).toBe('1600')
    expect(img.getAttribute('height')).toBe('900')
  })

  it('con ratio llena una caja de proporción fija y recorta según el punto focal', () => {
    const { container } = render(<Media media={imagen} sizes="100vw" ratio="4/5" />)
    const caja = container.firstElementChild as HTMLElement
    expect(caja.className).toContain('aspect-4/5')
    expect(screen.getByRole('img').style.objectPosition).toBe('30% 60%')
  })

  it('acepta un ratio por breakpoint', () => {
    const { container } = render(
      <Media media={imagen} sizes="100vw" ratio={{ base: '4/5', md: '16/9' }} />,
    )
    const clases = (container.firstElementChild as HTMLElement).className
    expect(clases).toContain('aspect-4/5')
    expect(clases).toContain('md:aspect-16/9')
  })

  it('solo muestra la marca de ejemplo si el archivo es placeholder y el aviso está activo', () => {
    const { rerender } = render(<Media media={imagen} sizes="100vw" mostrarAviso />)
    expect(screen.queryByText(UI.ejemplo)).toBeNull()

    rerender(<Media media={{ ...imagen, esPlaceholder: true }} sizes="100vw" />)
    expect(screen.queryByText(UI.ejemplo)).toBeNull()

    rerender(<Media media={{ ...imagen, esPlaceholder: true }} sizes="100vw" mostrarAviso />)
    expect(screen.getByText(UI.ejemplo)).toBeTruthy()
  })

  describe('video ambiental', () => {
    const video: MediaData = { ...imagen, url: '/api/media/file/taller.mp4', mimeType: 'video/mp4' }
    let play: ReturnType<typeof vi.fn<() => Promise<void>>>

    // jsdom no implementa matchMedia ni la reproducción de video.
    const conMovimientoReducido = (reducido: boolean) =>
      vi.stubGlobal('matchMedia', (query: string) => ({ matches: reducido, media: query }))

    beforeEach(() => {
      play = vi.fn<() => Promise<void>>(() => Promise.resolve())
      vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(play)
    })

    afterEach(() => {
      vi.unstubAllGlobals()
      vi.restoreAllMocks()
    })

    it('va sin sonido, en loop, con poster y botón para pausar', () => {
      conMovimientoReducido(false)
      const { container } = render(<Media media={video} poster={imagen} sizes="100vw" ambiental />)
      const el = container.querySelector('video')
      expect(el?.muted).toBe(true)
      expect(el?.loop).toBe(true)
      expect(el?.getAttribute('poster')).toBe(imagen.url)
      expect(screen.getByRole('button', { name: UI.reproducirVideo })).toBeTruthy()
      expect(play).toHaveBeenCalledOnce()
    })

    it('no arranca solo con prefers-reduced-motion', () => {
      conMovimientoReducido(true)
      render(<Media media={video} poster={imagen} sizes="100vw" ambiental />)
      expect(play).not.toHaveBeenCalled()
    })
  })

  it('un video no ambiental tiene controles y no precarga', () => {
    const { container } = render(
      <Media media={{ ...imagen, url: '/v.mp4', mimeType: 'video/mp4' }} sizes="100vw" />,
    )
    const video = container.querySelector('video')
    expect(video?.hasAttribute('controls')).toBe(true)
    expect(video?.getAttribute('preload')).toBe('none')
  })
})

describe('mediaDesdeCMS', () => {
  const doc = {
    id: 1,
    alt: 'Placard con puertas corredizas',
    tipoOrigen: 'generada',
    url: '/api/media/file/placard.png',
    width: 1200,
    height: 1500,
    mimeType: 'image/png',
    esPlaceholder: true,
    focalX: null,
    focalY: null,
    updatedAt: '',
    createdAt: '',
  } satisfies MediaDoc

  it('devuelve null si la relación no está poblada o no hay archivo', () => {
    expect(mediaDesdeCMS(3)).toBeNull()
    expect(mediaDesdeCMS(null)).toBeNull()
    expect(mediaDesdeCMS({ ...doc, url: null })).toBeNull()
  })

  it('convierte el alt "decorativa" del CMS en alt vacío', () => {
    expect(mediaDesdeCMS({ ...doc, alt: 'Decorativa' })?.alt).toBe('')
    expect(mediaDesdeCMS(doc)?.alt).toBe(doc.alt)
  })

  it('pide los archivos propios por ruta relativa y deja intactos los externos', () => {
    const absoluta = { ...doc, url: 'http://localhost:3000/api/media/file/placard.png?v=2' }
    expect(mediaDesdeCMS(absoluta)?.url).toBe('/api/media/file/placard.png?v=2')
    expect(mediaDesdeCMS(doc)?.url).toBe('/api/media/file/placard.png')
    const externa = { ...doc, url: 'https://cdn.example.com/placard.png' }
    expect(mediaDesdeCMS(externa)?.url).toBe('https://cdn.example.com/placard.png')
  })

  it('pasa los nulls del CMS a undefined', () => {
    const media = mediaDesdeCMS(doc)
    expect(media?.focalX).toBeUndefined()
    expect(media?.esPlaceholder).toBe(true)
  })
})
