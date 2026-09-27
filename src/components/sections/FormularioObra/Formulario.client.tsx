'use client'

import { type FormEvent, useActionState, useEffect, useRef, useState } from 'react'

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
import { ACEPTA_ADJUNTOS } from '@/lib/forms/comun'
import type { EstadoFormulario, ValoresObra } from '@/lib/forms/obra'
import { ETAPAS_OBRA } from '@/lib/forms/opciones'
import { UI } from '@/lib/ui-strings'

const F = UI.formulario

export type { TextosFormulario }

/** El server action llega como prop desde la sección (así este módulo no carga Payload). */
export type AccionFormulario = (
  anterior: EstadoFormulario,
  fd: FormData,
) => Promise<EstadoFormulario>

type Props = {
  accion: AccionFormulario
  tipologias: { id: number; nombre: string }[]
  textos: TextosFormulario
  whatsapp: string | null
  /** Ruta de la política de privacidad (link del consentimiento). */
  privacidad: string
  origen: string
  /** Clave pública de Turnstile (null: sin verificación, solo honeypot y límite). */
  claveTurnstile?: string | null
}

const INICIAL: EstadoFormulario = { estado: 'inicial' }

/** Orden de los campos: el foco va al primer error en este orden. */
const ORDEN = [
  'empresa',
  'nombre',
  'telefono',
  'email',
  'localidad',
  'unidades',
  'tipologias',
  'etapa',
  'fecha',
  'adjuntos',
  'mensaje',
  'consentimiento',
]

/**
 * Formulario de obra (docs/09 §4.2, docs/04 §7). Server action con useActionState: funciona sin
 * JS. Con JS valida antes de enviar con el mismo esquema, lleva el foco al primer error y, si el
 * servidor falla, conserva lo escrito y ofrece WhatsApp.
 */
export function FormularioObra({
  accion: enviar,
  tipologias,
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

  const errores = erroresLocales ?? (estado.estado === 'error' ? estado.errores : {})
  const valores: Partial<ValoresObra> = estado.estado === 'error' ? estado.valores : {}
  const v = (campo: keyof ValoresObra) => {
    const valor = valores[campo]
    return typeof valor === 'string' ? valor : ''
  }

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
    const lista = validador.current?.validarObra(new FormData(e.currentTarget)) ?? {}
    if (Object.keys(lista).length > 0) {
      e.preventDefault()
      setErroresLocales(lista)
      enfocarPrimerError(lista)
      return
    }
    setErroresLocales(null)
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

      <div className="formulario-grilla">
        <Campo id="empresa" rotulo={F.empresa} error={errores.empresa}>
          {(d) => (
            <input
              id="empresa"
              name="empresa"
              className="input"
              autoComplete="organization"
              defaultValue={v('empresa')}
              aria-invalid={Boolean(errores.empresa) || undefined}
              aria-describedby={d}
              required
            />
          )}
        </Campo>
        <Campo id="nombre" rotulo={F.nombreCargo} error={errores.nombre}>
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
        <Campo id="telefono" rotulo={F.telefono} ayuda={F.contactoAyuda} error={errores.telefono}>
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
        <Campo id="localidad" rotulo={F.localidadObra} opcional>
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
        <Campo id="unidades" rotulo={F.unidades} error={errores.unidades}>
          {(d) => (
            <input
              id="unidades"
              name="unidades"
              type="number"
              inputMode="numeric"
              min={1}
              className="input"
              defaultValue={v('unidades')}
              aria-invalid={Boolean(errores.unidades) || undefined}
              aria-describedby={d}
              required
            />
          )}
        </Campo>
      </div>

      {tipologias.length > 0 && (
        <fieldset className="campo mt-8">
          <legend className="campo-rotulo">
            {F.tipologias} <span className="text-fg-muted">{F.opcional}</span>
          </legend>
          <div className="opciones">
            {tipologias.map((t) => (
              <label key={t.id} className="opcion">
                <input
                  type="checkbox"
                  name="tipologias"
                  value={String(t.id)}
                  defaultChecked={(valores.tipologias ?? []).includes(String(t.id))}
                />
                {t.nombre}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset className="campo mt-8">
        <legend className="campo-rotulo">
          {F.etapa} <span className="text-fg-muted">{F.opcional}</span>
        </legend>
        <div className="opciones">
          {ETAPAS_OBRA.map((e) => (
            <label key={e.value} className="opcion">
              <input
                type="radio"
                name="etapa"
                value={e.value}
                defaultChecked={v('etapa') === e.value}
              />
              {e.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="formulario-grilla mt-8">
        <Campo id="fecha" rotulo={F.fecha} opcional ayuda={F.fechaAyuda}>
          {(d) => (
            <input
              id="fecha"
              name="fecha"
              className="input"
              defaultValue={v('fecha')}
              aria-describedby={d}
            />
          )}
        </Campo>
        <Campo
          id="adjuntos"
          rotulo={F.adjuntos}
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
      </div>

      <div className="mt-8">
        <Campo id="mensaje" rotulo={F.mensaje} opcional>
          {(d) => (
            <textarea
              id="mensaje"
              name="mensaje"
              rows={5}
              className="input py-3"
              defaultValue={v('mensaje')}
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

      <button
        type="submit"
        className="btn btn-primary mt-10"
        disabled={enviando}
        aria-disabled={enviando}
      >
        {enviando ? F.enviando : F.enviar}
      </button>
    </form>
  )
}
