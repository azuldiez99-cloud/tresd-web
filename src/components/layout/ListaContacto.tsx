import type { ReactNode } from 'react'

import { PlaceholderBadge, TextLink } from '@/components/ui'
import { cn } from '@/lib/cn'
import type { DatosContacto, DatoVisible } from '@/lib/contacto'
import { UI } from '@/lib/ui-strings'

/** Página de contacto: la zona de trabajo lleva ahí (docs/06 §12). */
const RUTA_CONTACTO = '/contacto'

function Marca({ dato, avisos }: { dato: DatoVisible; avisos: boolean }) {
  return !dato.confirmado && avisos ? <PlaceholderBadge className="ml-2 align-middle" /> : null
}

function Fila({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-small text-fg-muted">{rotulo}</dt>
      <dd>{children}</dd>
    </div>
  )
}

type Props = {
  datos: DatosContacto
  avisos: boolean
  /** Clases del `dl` (grilla y tamaño del texto de cada dato). */
  className?: string
  /** El link a /contacto en la zona sobra en la propia sección de contacto. */
  zonaConLink?: boolean
}

/**
 * Datos de contacto publicables (docs/06 §4.11 y §12): solo los confirmados o, con los avisos de
 * ejemplo activos, los demás marcados. Los usan el footer y la sección Contacto.
 */
export function ListaContacto({ datos, avisos, className, zonaConLink = true }: Props) {
  return (
    <address className="not-italic">
      <dl className={cn('grid gap-4 sm:grid-cols-2', className)}>
        {datos.whatsapp && (
          <Fila rotulo={UI.contacto.whatsapp}>
            <a
              href={datos.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link area-tactil"
            >
              {datos.whatsapp.visible}
              <span className="sr-only"> {UI.nuevaPestana}</span>
            </a>
            <Marca dato={datos.whatsapp} avisos={avisos} />
          </Fila>
        )}
        {datos.telefono && (
          <Fila rotulo={UI.contacto.telefono}>
            <a href={datos.telefono.href} className="link area-tactil">
              {datos.telefono.texto}
            </a>
            <Marca dato={datos.telefono} avisos={avisos} />
          </Fila>
        )}
        {datos.email && (
          <Fila rotulo={UI.contacto.email}>
            <a href={datos.email.href} className="link area-tactil break-all">
              {datos.email.texto}
            </a>
            <Marca dato={datos.email} avisos={avisos} />
          </Fila>
        )}
        {datos.taller && (
          <Fila rotulo={UI.contacto.taller}>
            {datos.taller.texto}
            <Marca dato={datos.taller} avisos={avisos} />
          </Fila>
        )}
        {datos.zona && (
          <Fila rotulo={UI.contacto.zona}>
            {zonaConLink ? (
              <TextLink href={RUTA_CONTACTO} className="area-tactil">
                {datos.zona}
              </TextLink>
            ) : (
              datos.zona
            )}
          </Fila>
        )}
        {datos.horarios && (
          <Fila rotulo={UI.contacto.horarios}>
            <span className="whitespace-pre-line">{datos.horarios.texto}</span>
            <Marca dato={datos.horarios} avisos={avisos} />
          </Fila>
        )}
      </dl>
      {datos.redes.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {datos.redes.map((r) => (
            <li key={r.url}>
              <TextLink href={r.url} nuevaPestana className="area-tactil">
                {UI.redes[r.red] ?? r.red}
              </TextLink>
            </li>
          ))}
        </ul>
      )}
    </address>
  )
}
