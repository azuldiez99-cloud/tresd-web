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
import { TextLink } from '@/components/ui/TextLink'
import {
  ACEPTA_ADJUNTOS,
  adjuntosValidos,
  archivosDelFormulario,
  erroresPorCampo,
} from '@/lib/forms/comun'
import {
  type EstadoPresupuesto,
  esquemaPresupuesto,
  leerFormularioPresupuesto,
  OTRA_CONSULTA,
  OTRO_MUEBLE,
  type ValoresPresupuesto,
} from '@/lib/forms/presupuesto'
import { UI } from '@/lib/ui-strings'

const F = UI.formulario

export type AccionPresupuesto = (
  anterior: EstadoPresupuesto,
  fd: FormData,
) => Promise<EstadoPresupuesto>

type Props = {
  accion: AccionPresupuesto
  tipologias: { id: number; nombre: string }[]
  /** Opciones marcadas al llegar (`?tipologia=cocinas` desde una página de tipología). */
  preseleccion: string[]
  textos: TextosFormulario
  whatsapp: string | null
  privacidad: string
  origen: string
  claveTurnstile?: string | null
}

const INICIAL: EstadoPresupuesto = { estado: 'inicial' }

/** Orden de los campos: el foco va al primer error en este orden. */
const ORDEN = [
  'necesidades',
  'nombre',
  'telefono',
  'email',
  'localidad',
  'mensaje',
  'adjuntos',
  'consentimiento',
]

/**
 * Formulario general de presupuesto (docs/09 §4.1): un solo paso, para completarlo en menos de un
 * minuto. Server action con useActionState: funciona sin JS. Con JS valida antes de enviar con el
 * mismo esquema y lleva el foco al primer error; si el servidor falla, conserva lo escrito y ofrece
 * WhatsApp.
 */
export function FormularioPresupuesto({
  accion: enviar,
  tipologias,
  preseleccion,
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

  const errores = erroresLocales ?? (estado.estado === 'error' ? estado.errores : {})
  const valores: Partial<ValoresPresupuesto> = estado.estado === 'error' ? estado.valores : {}
  const v = (campo: keyof ValoresPresupuesto) => {
    const valor = valores[campo]
    return typeof valor === 'string' ? valor : ''
  }
  const marcadas = estado.estado === 'error' ? [valores.necesidades ?? []].flat() : preseleccion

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
    const fd = new FormData(e.currentTarget)
    const resultado = esquemaPresupuesto.safeParse(leerFormularioPresupuesto(fd))
    const lista = resultado.success ? {} : erroresPorCampo(resultado.error)
    if (!adjuntosValidos(archivosDelFormulario(fd))) lista.adjuntos = F.errores.archivos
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
  const opciones = [
    ...tipologias.map((t) => ({ valor: String(t.id), rotulo: t.nombre })),
    { valor: OTRO_MUEBLE, rotulo: F.otroMueble },
    { valor: OTRA_CONSULTA, rotulo: F.otraConsulta },
  ]

  return (
    <form
      ref={formulario}
      action={accion}
      onSubmit={alEnviar}
      noValidate
      className="formulario"
      aria-describedby={general ? 'formulario-error' : undefined}
    >
      <CamposOcultos origen={origen} />
      {general && <AlertaGeneral mensaje={general} whatsapp={whatsapp} />}

      <fieldset
        className="campo"
        aria-describedby={errores.necesidades ? 'necesidades-error' : undefined}
      >
        <legend className="campo-rotulo">{F.necesidades}</legend>
        <div className="opciones">
          {opciones.map((o) => (
            <label key={o.valor} className="opcion">
              <input
                type="checkbox"
                name="necesidades"
                value={o.valor}
                defaultChecked={marcadas.includes(o.valor)}
              />
              {o.rotulo}
            </label>
          ))}
        </div>
        {errores.necesidades && (
          <p id="necesidades-error" className="campo-error">
            {errores.necesidades}
          </p>
        )}
      </fieldset>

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
        <Campo id="localidad" rotulo={F.localidad} error={errores.localidad}>
          {(d) => (
            <input
              id="localidad"
              name="localidad"
              className="input"
              autoComplete="address-level2"
              defaultValue={v('localidad')}
              aria-invalid={Boolean(errores.localidad) || undefined}
              aria-describedby={d}
              required
            />
          )}
        </Campo>
      </div>

      <div className="mt-8">
        <Campo
          id="mensaje"
          rotulo={F.mensajeProyecto}
          opcional
          ayuda={F.mensajeAyuda}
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

      <div className="mt-8">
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
