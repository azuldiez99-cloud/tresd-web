'use client'

import { useSearchParams } from 'next/navigation'
import {
  type CSSProperties,
  type MouseEvent,
  useDeferredValue,
  useEffect,
  useId,
  useMemo,
  useState,
} from 'react'

import { Media, PlaceholderBadge, Text } from '@/components/ui'
import { DialogoBase } from '@/components/ui/DialogoBase.client'
import {
  type EstadoCatalogo,
  filtrarPlacas,
  hayFiltros,
  leerEstado,
  ORDENES,
  type Orden,
  type PlacaCatalogo,
  queryDeEstado,
  TANDA,
  type Tono,
} from '@/lib/catalogo'
import { TONOS, TONOS_PLURAL } from '@/lib/materiales'
import { UI } from '@/lib/ui-strings'
import { buildWhatsAppUrl } from '@/lib/whatsapp'

import { FichaPlaca } from './FichaPlaca.client'

const C = UI.catalogo

export type TextosCatalogo = { ctaConsulta: string; rotuloUsos: string }

type Props = {
  placas: PlacaCatalogo[]
  familias: { slug: string; nombre: string; descripcion?: string | null }[]
  /** Número y plantilla de WhatsApp ({nombre} = la placa); null si no está confirmado. */
  whatsapp: { numero: string; plantilla: string | null } | null
  textos: TextosCatalogo
  mostrarAvisos: boolean
  ruta: string
}

const alternar = <T,>(lista: T[], valor: T) =>
  lista.includes(valor) ? lista.filter((v) => v !== valor) : [...lista, valor]

/**
 * Catálogo de placas (docs/06 §8). El estado vive en la URL (`?q=&familia=&tono=&orden=&placa=`):
 * se comparte y el botón atrás funciona (cambios de filtro y la ficha abierta suman una entrada al
 * historial; lo que se escribe y el paso entre placas, no). Sin JS, la barra es un formulario GET
 * que el servidor resuelve con las mismas funciones.
 */
export function Catalogo({ placas, familias, whatsapp, textos, mostrarAvisos, ruta }: Props) {
  const params = useSearchParams()
  const estado = useMemo(() => leerEstado(params), [params])

  // La búsqueda se filtra con el texto local (sin esperar a la URL) y se escribe en la URL.
  const [q, setQ] = useState(estado.q)
  const [versionBusqueda, setVersionBusqueda] = useState(0)
  const qDiferida = useDeferredValue(q)
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false)
  const idFiltros = useId()

  // Atrás/adelante: la búsqueda vuelve a lo que diga la URL.
  useEffect(() => {
    const alVolver = () => {
      setQ(leerEstado(new URLSearchParams(window.location.search)).q)
      setVersionBusqueda((v) => v + 1)
    }
    window.addEventListener('popstate', alVolver)
    return () => window.removeEventListener('popstate', alVolver)
  }, [])

  const actual: EstadoCatalogo = { ...estado, q }
  const visibles = useMemo(
    () => filtrarPlacas(placas, { ...estado, q: qDiferida }),
    [placas, estado, qDiferida],
  )

  // Cambiar un filtro vuelve a la primera tanda; abrir una placa o ver más, no.
  const filtrar = (cambios: Partial<EstadoCatalogo>) =>
    navegar({ ...actual, ...cambios, ver: TANDA })

  const navegar = (nuevo: EstadoCatalogo, modo: 'push' | 'replace' = 'push') => {
    const url = `${ruta}${queryDeEstado(nuevo)}`
    if (modo === 'push') window.history.pushState(null, '', url)
    else window.history.replaceState(null, '', url)
  }

  const limpiar = () => {
    setQ('')
    setVersionBusqueda((v) => v + 1)
    filtrar({ q: '', familias: [], tonos: [] })
  }

  // Vista ampliada: recorre lo filtrado; una placa abierta desde otro lado (el home) usa todas.
  const abiertaEnVisibles = visibles.findIndex((p) => p.slug === estado.placa)
  const recorrido = abiertaEnVisibles >= 0 ? visibles : placas
  const indice = recorrido.findIndex((p) => p.slug === estado.placa)
  const abierta = indice >= 0 ? recorrido[indice] : undefined
  // La última placa abierta sigue montada mientras el diálogo se desvanece.
  const [ultima, setUltima] = useState(abierta)
  if (abierta && abierta !== ultima) setUltima(abierta)
  const mostrada = abierta ?? ultima

  const abrir = (e: MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    navegar({ ...actual, placa: slug })
  }
  const cerrar = () => navegar({ ...actual, placa: null })
  const mover = (paso: number) => {
    const total = recorrido.length
    const destino = recorrido[(indice + paso + total) % total]
    if (destino) navegar({ ...actual, placa: destino.slug }, 'replace')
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

  const cantidadFiltros = estado.familias.length + estado.tonos.length
  const unaFamilia =
    estado.familias.length === 1 ? familias.find((f) => f.slug === estado.familias[0]) : undefined
  const hrefPlaca = (slug: string) => `${ruta}${queryDeEstado({ ...actual, placa: slug })}`

  return (
    <>
      <form
        action={ruta}
        method="get"
        role="search"
        className="catalogo-barra"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="catalogo-fila">
          <label className="catalogo-busqueda">
            <span className="sr-only">{C.buscar}</span>
            <input
              key={versionBusqueda}
              type="search"
              name="q"
              defaultValue={q}
              placeholder={C.buscarPista}
              autoComplete="off"
              className="input"
              onChange={(e) => {
                setQ(e.target.value)
                navegar({ ...actual, q: e.target.value.trim(), ver: TANDA }, 'replace')
              }}
            />
          </label>
          <button
            type="button"
            className="btn btn-secondary catalogo-abrir-filtros"
            aria-expanded={filtrosAbiertos}
            aria-controls={idFiltros}
            onClick={() => setFiltrosAbiertos((a) => !a)}
          >
            {C.filtros}
            {cantidadFiltros > 0 && <span className="text-medida"> ({cantidadFiltros})</span>}
          </button>
        </div>

        <div
          id={idFiltros}
          className="catalogo-filtros"
          data-abierto={filtrosAbiertos || undefined}
        >
          {familias.length > 0 && (
            <fieldset className="catalogo-faceta">
              <legend className="catalogo-leyenda">{C.familia}</legend>
              <div className="opciones">
                {familias.map((f) => (
                  <label key={f.slug} className="opcion opcion-filtro">
                    <input
                      type="checkbox"
                      name="familia"
                      value={f.slug}
                      checked={estado.familias.includes(f.slug)}
                      onChange={() => filtrar({ familias: alternar(estado.familias, f.slug) })}
                    />
                    {f.nombre}
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          <fieldset className="catalogo-faceta">
            <legend className="catalogo-leyenda">{C.tono}</legend>
            <div className="opciones">
              {TONOS.map((t) => (
                <label key={t.value} className="opcion opcion-filtro">
                  <input
                    type="checkbox"
                    name="tono"
                    value={t.value}
                    checked={estado.tonos.includes(t.value)}
                    onChange={() => filtrar({ tonos: alternar<Tono>(estado.tonos, t.value) })}
                  />
                  {TONOS_PLURAL[t.value]}
                </label>
              ))}
            </div>
          </fieldset>
          {/* Sin JS, los filtros se aplican al enviar el formulario. */}
          <button type="submit" className="btn btn-secondary solo-sin-js">
            {C.aplicar}
          </button>
        </div>

        <div className="catalogo-estado">
          <p role="status" className="text-medida text-fg-muted">
            {C.cantidad(visibles.length)}
          </p>
          {hayFiltros(actual) && (
            <button type="button" className="link area-tactil text-small" onClick={limpiar}>
              {C.limpiar}
            </button>
          )}
          <label className="catalogo-orden">
            <span className="sr-only">{C.orden}</span>
            <select
              name="orden"
              className="input"
              value={estado.orden}
              onChange={(e) => filtrar({ orden: e.target.value as Orden })}
            >
              {ORDENES.map((o) => (
                <option key={o} value={o}>
                  {C.ordenes[o]}
                </option>
              ))}
            </select>
          </label>
        </div>
      </form>

      {unaFamilia?.descripcion && (
        <Text tamano="lead" className="mt-8 max-w-[52ch]">
          {unaFamilia.descripcion}
        </Text>
      )}

      {visibles.length > 0 ? (
        <ul className="catalogo-grilla">
          {visibles.slice(0, estado.ver).map((p) => (
            <li key={p.id} className="catalogo-item">
              <a href={hrefPlaca(p.slug)} className="muestra" onClick={(e) => abrir(e, p.slug)}>
                <span
                  className="muestra-textura media-hover"
                  style={p.color ? ({ '--muestra-color': p.color } as CSSProperties) : undefined}
                >
                  {p.textura && (
                    <Media
                      media={{ ...p.textura, alt: '' }}
                      llenar
                      sizes="(min-width: 80rem) 18vw, (min-width: 64rem) 22vw, (min-width: 48rem) 30vw, 46vw"
                      mostrarAviso={false}
                    />
                  )}
                  {mostrarAvisos && p.esPlaceholder && <PlaceholderBadge posicion="esquina" />}
                </span>
                <span className="mt-3 block text-small text-fg-heading">
                  {p.nombre}
                  {p.familia && <span className="sr-only">,</span>}
                </span>{' '}
                {p.familia && (
                  <span className="block text-medida text-fg-muted">{p.familia.nombre}</span>
                )}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
      {visibles.length > estado.ver && (
        <a
          href={`${ruta}${queryDeEstado({ ...actual, placa: null, ver: estado.ver + TANDA })}`}
          className="btn btn-secondary mt-10"
          onClick={(e) => {
            e.preventDefault()
            navegar({ ...actual, ver: estado.ver + TANDA }, 'replace')
          }}
        >
          {C.mostrarMas(visibles.length - estado.ver)}
        </a>
      )}
      {visibles.length === 0 && (
        <div className="catalogo-vacio">
          <p className="text-h3 text-fg-heading">{C.sinResultados}</p>
          <p className="mt-2 text-fg-muted">{C.sinResultadosAyuda}</p>
          <button type="button" className="btn btn-secondary mt-6" onClick={limpiar}>
            {C.limpiar}
          </button>
        </div>
      )}

      <DialogoBase
        variante="completo"
        abierto={Boolean(abierta)}
        onCerrar={cerrar}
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
                    })
                  : null
              }
              textos={textos}
              mostrarAvisos={mostrarAvisos}
            />
            {recorrido.length > 1 && indice >= 0 && (
              <div className="ficha-placa-pie">
                <p aria-live="polite" className="text-medida text-fg-muted">
                  {UI.visor.posicion(indice + 1, recorrido.length)}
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
