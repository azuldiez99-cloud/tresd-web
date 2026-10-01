'use client'

import {
  type FormEvent,
  useActionState,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'

import {
  AlertaGeneral,
  Campo,
  CamposOcultos,
  Consentimiento,
  describeEmail,
  Exito,
  type TextosFormulario,
} from '@/components/forms/partes'
import { Turnstile } from '@/components/forms/Turnstile.client'
import { useValidador } from '@/components/forms/useValidador'
import { TextLink } from '@/components/ui/TextLink'
import { ACEPTA_ADJUNTOS } from '@/lib/forms/comun'
import { ENTREGAS_TALLER, MAX_PLACAS_TALLER, TRABAJOS_TALLER } from '@/lib/forms/opciones'
import type { EstadoTaller, ValoresTaller } from '@/lib/forms/taller'
import { UI } from '@/lib/ui-strings'

const F = UI.formulario

export type { TextosFormulario }

/** El server action llega como prop desde la sección (así este módulo no carga Payload). */
export type AccionTaller = (anterior: EstadoTaller, fd: FormData) => Promise<EstadoTaller>

export type GrupoPlacas = { linea: string; placas: { id: number; nombre: string; slug: string }[] }

type Props = {
  accion: AccionTaller
  /** Placas del catálogo por línea (el selector). */
  grupos: GrupoPlacas[]
  textos: TextosFormulario
  whatsapp: string | null
  /** Ruta de la política de privacidad (link del consentimiento). */
  privacidad: string
  origen: string
  /** Clave pública de Turnstile (null: sin verificación, solo honeypot y límite). */
  claveTurnstile?: string | null
}

const INICIAL: EstadoTaller = { estado: 'inicial' }

/** Orden de los campos: el foco va al primer error en este orden. */
const ORDEN = [
  'adjuntos',
  'placas',
  'cantidadPlacas',
  'plazo',
  'mensaje',
  'nombre',
  'empresa',
  'telefono',
  'email',
  'localidad',
  'consentimiento',
]

const sinSuscripcion = () => () => {}

/**
 * `?placa=<slug>` de la URL ("Pedir corte en este material" en la ficha de cada placa). Se lee en
 * el navegador: la página sigue siendo estática y, sin JS, el selector arranca vacío.
 */
function usePlacaDeLaUrl(): string {
  return useSyncExternalStore(
    sinSuscripcion,
    () => new URLSearchParams(window.location.search).get('placa') ?? '',
    () => '',
  )
}

/** true recién en el navegador: los botones que suman o quitan placas no sirven sin JS. */
function useHidratado(): boolean {
  return useSyncExternalStore(
    sinSuscripcion,
    () => true,
    () => false,
  )
}

/**
 * Formulario del servicio de taller (D-050, docs/04 §7). Server action con useActionState:
 * funciona sin JS. Con JS valida antes de enviar con el mismo esquema, lleva el foco al primer
 * error, deja sumar hasta seis placas y, si el servidor falla, conserva lo escrito y ofrece WhatsApp.
 */
export function FormularioTaller({
  accion: enviar,
  grupos,
  textos,
  whatsapp,
  privacidad,
  origen,
  claveTurnstile = null,
}: Props) {
  const [estado, accion, enviando] = useActionState(enviar, INICIAL)
  const [erroresLocales, setErroresLocales] = useState<Record<string, string> | null>(null)
  const formulario = useRef<HTMLFormElement>(null)
  const exito = useRef<HTMLHeadingElement>(null)
  const { validador, precargar } = useValidador()
  const hidratado = useHidratado()

  const errores = erroresLocales ?? (estado.estado === 'error' ? estado.errores : {})
  const valores: Partial<ValoresTaller> = estado.estado === 'error' ? estado.valores : {}
  const v = (campo: keyof ValoresTaller) => {
    const valor = valores[campo]
    return typeof valor === 'string' ? valor : ''
  }
  const marcados = [valores.trabajos ?? []].flat()

  // Filas de placa: claves estables para sumar y quitar sin perder lo elegido en las otras.
  const slugDeLaUrl = usePlacaDeLaUrl()
  const desdeLaUrl = grupos
    .flatMap((g) => g.placas)
    .find((p) => p.slug === slugDeLaUrl.toLowerCase())
  const elegidas = [valores.placas ?? []].flat()
  const proxima = useRef(Math.max(1, elegidas.length))
  const [filas, setFilas] = useState(() =>
    Array.from({ length: Math.max(1, elegidas.length) }, (_, i) => i),
  )
  const porDefecto = (i: number) =>
    elegidas[i] ?? (i === 0 && desdeLaUrl ? String(desdeLaUrl.id) : '')

  const enfocarPrimerError = (lista: Record<string, string>) => {
    const primero = ORDEN.find((c) => lista[c])
    if (primero) formulario.current?.querySelector<HTMLElement>(`[name="${primero}"]`)?.focus()
  }

  // Después de un envío: foco al mensaje de éxito o al primer error que devolvió el servidor.
  useEffect(() => {
    if (estado.estado === 'ok') exito.current?.focus()
    if (estado.estado === 'error') enfocarPrimerError(estado.errores)
  }, [estado])

  const alEnviar = (e: FormEvent<HTMLFormElement>) => {
    // Sin el validador todavía (caso raro: se envía apenas carga), valida el servidor.
    const lista = validador.current?.validarTaller(new FormData(e.currentTarget)) ?? {}
    if (Object.keys(lista).length > 0) {
      e.preventDefault()
      setErroresLocales(lista)
      enfocarPrimerError(lista)
      return
    }
    setErroresLocales(null)
  }

  const sumarPlaca = () => {
    const clave = proxima.current++
    setFilas((f) => [...f, clave])
    // El foco va al selector nuevo, que se monta en el próximo cuadro.
    requestAnimationFrame(() =>
      formulario.current?.querySelector<HTMLElement>(`#placa-${clave}`)?.focus(),
    )
  }

  const quitarPlaca = (clave: number, i: number) => {
    // El foco pasa a la placa anterior (o a la siguiente, si se quitó la primera).
    const destino = filas[i > 0 ? i - 1 : 1]
    setFilas((f) => f.filter((x) => x !== clave))
    requestAnimationFrame(() =>
      formulario.current?.querySelector<HTMLElement>(`#placa-${destino}`)?.focus(),
    )
  }

  if (estado.estado === 'ok')
    return <Exito refTitulo={exito} nombre={estado.nombre} textos={textos} whatsapp={whatsapp} />

  const general = estado.estado === 'error' ? estado.general : undefined

  return (
    <form
      ref={formulario}
      action={accion}
      onSubmit={alEnviar}
      onFocus={precargar}
      onPointerEnter={precargar}
      onTouchStart={precargar}
      noValidate
      className="formulario"
      aria-describedby={general ? 'formulario-error' : undefined}
    >
      <CamposOcultos origen={origen} />
      {general && <AlertaGeneral mensaje={general} whatsapp={whatsapp} />}

      <Campo
        id="adjuntos"
        rotulo={F.despiece}
        opcional
        ayuda={F.adjuntosAyuda}
        error={errores.adjuntos}
      >
        {(d) => (
          <input
            id="adjuntos"
            name="adjuntos"
            type="file"
            multiple
            accept={ACEPTA_ADJUNTOS}
            className="input input-archivo"
            aria-invalid={Boolean(errores.adjuntos) || undefined}
            aria-describedby={d}
          />
        )}
      </Campo>

      {grupos.length > 0 && (
        <fieldset
          className="campo mt-8"
          aria-describedby={errores.placas ? 'placas-error' : undefined}
        >
          <legend className="campo-rotulo">
            {F.placas} <span className="text-fg-muted">{F.opcional}</span>
          </legend>
          <ul className="grid gap-3">
            {filas.map((clave, i) => (
              <li key={clave} className="flex items-center gap-3">
                <select
                  // Remonta si cambia el valor inicial (la placa de la URL llega al hidratar).
                  key={porDefecto(i)}
                  id={`placa-${clave}`}
                  name="placas"
                  aria-label={F.placa(i + 1)}
                  className="input"
                  defaultValue={porDefecto(i)}
                  aria-invalid={Boolean(errores.placas) || undefined}
                >
                  <option value="">{F.elegirPlaca}</option>
                  {grupos.map((g) => (
                    <optgroup key={g.linea} label={g.linea}>
                      {g.placas.map((p) => (
                        <option key={p.id} value={String(p.id)}>
                          {p.nombre}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                {hidratado && filas.length > 1 && (
                  <button
                    type="button"
                    className="carril-boton flex-none"
                    aria-label={F.quitarPlaca(i + 1)}
                    onClick={() => quitarPlaca(clave, i)}
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                )}
              </li>
            ))}
          </ul>
          {hidratado && filas.length < MAX_PLACAS_TALLER && (
            <button type="button" className="link mt-3 min-h-11 self-start" onClick={sumarPlaca}>
              + {F.sumarPlaca}
            </button>
          )}
          {errores.placas && (
            <p id="placas-error" className="campo-error">
              {errores.placas}
            </p>
          )}
        </fieldset>
      )}

      <div className="formulario-grilla mt-8">
        <Campo
          id="cantidadPlacas"
          rotulo={F.cantidadPlacas}
          opcional
          error={errores.cantidadPlacas}
        >
          {(d) => (
            <input
              id="cantidadPlacas"
              name="cantidadPlacas"
              type="number"
              inputMode="numeric"
              min={1}
              className="input"
              defaultValue={v('cantidadPlacas')}
              aria-invalid={Boolean(errores.cantidadPlacas) || undefined}
              aria-describedby={d}
            />
          )}
        </Campo>
        <Campo id="plazo" rotulo={F.plazo} opcional ayuda={F.plazoAyuda} error={errores.plazo}>
          {(d) => (
            <input
              id="plazo"
              name="plazo"
              className="input"
              defaultValue={v('plazo')}
              aria-invalid={Boolean(errores.plazo) || undefined}
              aria-describedby={d}
            />
          )}
        </Campo>
      </div>

      <fieldset className="campo mt-8">
        <legend className="campo-rotulo">
          {F.trabajos} <span className="text-fg-muted">{F.opcional}</span>
        </legend>
        <div className="opciones">
          {TRABAJOS_TALLER.map((t) => (
            <label key={t.value} className="opcion">
              <input
                type="checkbox"
                name="trabajos"
                value={t.value}
                defaultChecked={marcados.includes(t.value)}
              />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="campo mt-8">
        <legend className="campo-rotulo">
          {F.entrega} <span className="text-fg-muted">{F.opcional}</span>
        </legend>
        <div className="opciones">
          {ENTREGAS_TALLER.map((e) => (
            <label key={e.value} className="opcion">
              <input
                type="radio"
                name="entrega"
                value={e.value}
                defaultChecked={v('entrega') === e.value}
              />
              {e.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8">
        <Campo
          id="mensaje"
          rotulo={F.mensaje}
          opcional
          ayuda={F.mensajeTallerAyuda}
          error={errores.mensaje}
        >
          {(d) => (
            <textarea
              id="mensaje"
              name="mensaje"
              rows={4}
              className="input py-3"
              defaultValue={v('mensaje')}
              aria-invalid={Boolean(errores.mensaje) || undefined}
              aria-describedby={d}
            />
          )}
        </Campo>
      </div>

      <div className="formulario-grilla mt-8">
        <Campo id="nombre" rotulo={F.nombre} error={errores.nombre}>
          {(d) => (
            <input
              id="nombre"
              name="nombre"
              className="input"
              autoComplete="name"
              defaultValue={v('nombre')}
              aria-invalid={Boolean(errores.nombre) || undefined}
              aria-describedby={d}
              required
            />
          )}
        </Campo>
        <Campo id="empresa" rotulo={F.taller} opcional>
          {(d) => (
            <input
              id="empresa"
              name="empresa"
              className="input"
              autoComplete="organization"
              defaultValue={v('empresa')}
              aria-describedby={d}
            />
          )}
        </Campo>
        <Campo id="telefono" rotulo={F.telefono} error={errores.telefono}>
          {(d) => (
            <input
              id="telefono"
              name="telefono"
              type="tel"
              inputMode="tel"
              className="input"
              autoComplete="tel"
              defaultValue={v('telefono')}
              aria-invalid={Boolean(errores.telefono) || undefined}
              aria-describedby={d}
            />
          )}
        </Campo>
        <Campo id="email" rotulo={F.email} error={errores.email}>
          {(d) => (
            <input
              id="email"
              name="email"
              type="email"
              className="input"
              autoComplete="email"
              defaultValue={v('email')}
              aria-invalid={Boolean(errores.email) || undefined}
              aria-describedby={describeEmail(d, errores.telefono)}
            />
          )}
        </Campo>
        <Campo id="localidad" rotulo={F.localidad} opcional>
          {(d) => (
            <input
              id="localidad"
              name="localidad"
              className="input"
              autoComplete="address-level2"
              defaultValue={v('localidad')}
              aria-describedby={d}
            />
          )}
        </Campo>
      </div>

      <Consentimiento
        privacidad={privacidad}
        marcado={v('consentimiento') === 'on'}
        error={errores.consentimiento}
      />
      <Turnstile claveSitio={claveTurnstile} intento={estado} />

      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={enviando}
          aria-disabled={enviando}
        >
          {enviando ? F.enviando : F.enviar}
        </button>
        {whatsapp && (
          <p className="text-small text-fg-muted">
            {F.preferisWhatsApp}{' '}
            <TextLink href={whatsapp} nuevaPestana>
              {F.escribinos}
            </TextLink>
          </p>
        )}
      </div>
    </form>
  )
}
