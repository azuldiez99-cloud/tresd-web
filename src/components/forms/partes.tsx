'use client'

import Link from 'next/link'
import { type ReactNode, type Ref, useSyncExternalStore } from 'react'

import { EnlaceWhatsApp } from '@/components/layout/EnlaceWhatsApp'
import { CAMPO_TRAMPA, CAMPOS_UTM } from '@/lib/forms/comun'
import { UI } from '@/lib/ui-strings'

// Piezas compartidas por los formularios de presupuesto, obra y taller (docs/09 §4, docs/04 §7).

const F = UI.formulario

export type TextosFormulario = {
  exito: string
  queSigue: string | null
  error: string | null
}

/**
 * Campo con label visible, ayuda y error asociados por aria-describedby. La nota es una ayuda
 * corta que va en el mismo rótulo, al lado (ya forma parte del nombre accesible); conserva el id
 * `${id}-ayuda` para que otros campos puedan referirla.
 */
export function Campo({
  id,
  rotulo,
  opcional,
  nota,
  ayuda,
  error,
  children,
}: {
  id: string
  rotulo: string
  opcional?: boolean
  nota?: string
  ayuda?: string
  error?: string
  children: (describe: string | undefined) => ReactNode
}) {
  const describe = [ayuda && `${id}-ayuda`, error && `${id}-error`].filter(Boolean).join(' ')
  return (
    <div className="campo">
      <label htmlFor={id} className="campo-rotulo">
        {rotulo}
        {opcional && <span className="text-fg-muted"> {F.opcional}</span>}
        {nota && (
          <span id={`${id}-ayuda`} className="text-fg-muted">
            {' '}
            {nota}
          </span>
        )}
      </label>
      {ayuda && (
        <p id={`${id}-ayuda`} className="campo-ayuda">
          {ayuda}
        </p>
      )}
      {children(describe || undefined)}
      {error && (
        <p id={`${id}-error`} className="campo-error">
          {error}
        </p>
      )}
    </div>
  )
}

/**
 * El email comparte el error de contacto del teléfono ("dejanos un teléfono o un email"): quien
 * llega al email con el lector de pantalla también lo escucha.
 */
export function describeEmail(
  propio: string | undefined,
  errorContacto?: string,
): string | undefined {
  return [propio, errorContacto && 'telefono-error'].filter(Boolean).join(' ') || undefined
}

const sinSuscripcion = () => () => {}

/**
 * Campos ocultos: origen, campaña (UTM de la URL de llegada, docs/09 §6) y la trampa para bots.
 * Los UTM se leen en el navegador: también funciona en páginas estáticas, y en el primer HTML (sin
 * JS) simplemente no van.
 */
export function CamposOcultos({ origen }: { origen: string }) {
  const busqueda = useSyncExternalStore(
    sinSuscripcion,
    () => window.location.search,
    () => '',
  )
  const parametros = new URLSearchParams(busqueda)
  return (
    <>
      <input type="hidden" name="origen" value={origen} />
      {CAMPOS_UTM.map((c) => {
        const valor = parametros.get(`utm_${c}`)?.slice(0, 120)
        return valor ? <input key={c} type="hidden" name={`utm_${c}`} value={valor} /> : null
      })}
      {/* Trampa para bots: fuera de la vista y del orden de tabulación. */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={CAMPO_TRAMPA}>{F.trampa}</label>
        <input id={CAMPO_TRAMPA} name={CAMPO_TRAMPA} tabIndex={-1} autoComplete="off" />
      </div>
    </>
  )
}

/** Consentimiento con link a la política de privacidad. */
export function Consentimiento({
  privacidad,
  marcado,
  error,
}: {
  privacidad: string
  marcado: boolean
  error?: string
}) {
  return (
    <div className="campo mt-8">
      <label className="opcion-consentimiento">
        <input
          type="checkbox"
          name="consentimiento"
          defaultChecked={marcado}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? 'consentimiento-error' : undefined}
          required
        />
        <span>
          {F.consentimiento}{' '}
          <Link href={privacidad} className="link">
            {F.privacidad}
          </Link>
          .
        </span>
      </label>
      {error && (
        <p id="consentimiento-error" className="campo-error">
          {error}
        </p>
      )}
    </div>
  )
}

/** Error que no es de un campo (servidor, límite, verificación): con WhatsApp como salida. */
export function AlertaGeneral({ mensaje, whatsapp }: { mensaje: string; whatsapp: string | null }) {
  return (
    <div id="formulario-error" role="alert" className="formulario-alerta">
      <p>{mensaje}</p>
      {whatsapp && <EnlaceWhatsApp href={whatsapp} className="mt-4" />}
    </div>
  )
}

/** Éxito (docs/09 §4.3): saludo con el nombre, qué pasa ahora y WhatsApp para adelantar. */
export function Exito({
  refTitulo,
  nombre,
  textos,
  whatsapp,
}: {
  refTitulo: Ref<HTMLHeadingElement>
  nombre: string
  textos: TextosFormulario
  whatsapp: string | null
}) {
  return (
    <div className="formulario-exito" role="status">
      <h3 ref={refTitulo} tabIndex={-1} className="text-h3 text-fg-heading">
        {textos.exito.replace('{nombre}', nombre).replace(/,\s*\./, '.')}
      </h3>
      {textos.queSigue && <p className="mt-3 whitespace-pre-line">{textos.queSigue}</p>}
      {whatsapp && <EnlaceWhatsApp href={whatsapp} className="mt-6" />}
    </div>
  )
}
