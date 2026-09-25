import Link from 'next/link'

import { Container, PlaceholderBadge, TextLink } from '@/components/ui'
import { IconoWhatsApp } from '@/components/ui/iconos'
import { mostrarAvisos } from '@/lib/ajustes'
import { datosDeContacto, type DatoVisible } from '@/lib/contacto'
import { resolverCta, resolverLink } from '@/lib/links'
import { mediaDesdeCMS } from '@/lib/media'
import { getAjustes, getContacto, getFooter } from '@/lib/queries/globales'
import { UI } from '@/lib/ui-strings'

import { BotonCta } from './BotonCta.client'
import { Logo } from './Logo'

/** Página de contacto: la zona de trabajo del footer lleva ahí (docs/06 §12). */
const RUTA_CONTACTO = '/contacto'

function Marca({ dato, avisos }: { dato: DatoVisible; avisos: boolean }) {
  return !dato.confirmado && avisos ? <PlaceholderBadge className="ml-2 align-middle" /> : null
}

function FilaContacto({ rotulo, children }: { rotulo: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-small text-fg-muted">{rotulo}</dt>
      <dd>{children}</dd>
    </div>
  )
}

/** Footer global (docs/06 §12), tema carbón. Todo sale de los globals Footer, Contacto y Ajustes. */
export async function Footer() {
  const [footer, contacto, ajustes] = await Promise.all([getFooter(), getContacto(), getAjustes()])
  const avisos = mostrarAvisos(ajustes)
  const datos = datosDeContacto(contacto, avisos)
  const cta = resolverCta(footer.cta, datos.whatsapp?.href ?? null)
  const nombre = ajustes.nombreSitio ?? ''
  const columnas = (footer.columnas ?? [])
    .map((col) => ({
      ...col,
      links: (col.links ?? []).flatMap((l) => {
        const destino = resolverLink(l.link)
        return destino ? [{ id: l.id ?? l.label, label: l.label, ...destino }] : []
      }),
    }))
    .filter((col) => col.links.length > 0)
  const legales = (footer.linksLegales ?? []).flatMap((l) => {
    const destino = resolverLink(l.link)
    return destino ? [{ id: l.id ?? l.label, label: l.label, ...destino }] : []
  })
  const mostrarContacto = footer.mostrarDatosContacto !== false

  return (
    // Con el footer en pantalla, el botón flotante de WhatsApp se oculta (docs/09 §3).
    <footer data-theme="carbon" data-ocultar-whatsapp="" className="pt-section-galeria">
      <Container>
        {(footer.frase || cta || datos.whatsapp) && (
          <div className="grid gap-8 border-b border-border pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
            {footer.frase && (
              <p className="text-h2 text-fg-heading lg:col-span-7">{footer.frase}</p>
            )}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
              {cta && <BotonCta cta={cta} anchoCompleto />}
              {datos.whatsapp && (
                <a
                  href={datos.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <IconoWhatsApp />
                  {UI.contacto.whatsapp}
                  <span className="sr-only"> {UI.nuevaPestana}</span>
                </a>
              )}
            </div>
          </div>
        )}

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-gutter lg:py-16">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" className="inline-flex min-h-11 items-center">
              <Logo
                logo={mediaDesdeCMS(ajustes.marca?.logoSobreOscuro)}
                nombre={nombre}
                className="h-8"
                anchoMaximo={240}
                diferido
              />
            </Link>
            {footer.textoMarca && (
              <p className="max-w-xs mt-4 text-small text-fg-muted">{footer.textoMarca}</p>
            )}
          </div>

          {columnas.length > 0 && (
            <nav
              aria-label={UI.navegacionPie}
              className="grid grid-cols-2 gap-gutter sm:col-span-2 lg:col-span-4"
            >
              {columnas.map((col) => (
                <div key={col.id ?? col.titulo}>
                  <h2 className="text-eyebrow text-fg-muted">{col.titulo}</h2>
                  <ul className="mt-4 space-y-2">
                    {col.links.map((l) => (
                      <li key={l.id}>
                        <Link href={l.href} className="link-nav inline-block py-1">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          )}

          {mostrarContacto && (
            <div className="sm:col-span-2 lg:col-span-4">
              {footer.tituloContacto && (
                <h2 className="text-eyebrow text-fg-muted">{footer.tituloContacto}</h2>
              )}
              <address className="mt-4 not-italic">
                <dl className="grid gap-4 sm:grid-cols-2">
                  {datos.whatsapp && (
                    <FilaContacto rotulo={UI.contacto.whatsapp}>
                      <a
                        href={datos.whatsapp.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link"
                      >
                        {datos.whatsapp.visible}
                        <span className="sr-only"> {UI.nuevaPestana}</span>
                      </a>
                      <Marca dato={datos.whatsapp} avisos={avisos} />
                    </FilaContacto>
                  )}
                  {datos.telefono && (
                    <FilaContacto rotulo={UI.contacto.telefono}>
                      <a href={datos.telefono.href} className="link">
                        {datos.telefono.texto}
                      </a>
                      <Marca dato={datos.telefono} avisos={avisos} />
                    </FilaContacto>
                  )}
                  {datos.email && (
                    <FilaContacto rotulo={UI.contacto.email}>
                      <a href={datos.email.href} className="link break-all">
                        {datos.email.texto}
                      </a>
                      <Marca dato={datos.email} avisos={avisos} />
                    </FilaContacto>
                  )}
                  {datos.taller && (
                    <FilaContacto rotulo={UI.contacto.taller}>
                      {datos.taller.texto}
                      <Marca dato={datos.taller} avisos={avisos} />
                    </FilaContacto>
                  )}
                  {datos.zona && (
                    <FilaContacto rotulo={UI.contacto.zona}>
                      <TextLink href={RUTA_CONTACTO}>{datos.zona}</TextLink>
                    </FilaContacto>
                  )}
                  {datos.horarios && (
                    <FilaContacto rotulo={UI.contacto.horarios}>
                      <span className="whitespace-pre-line">{datos.horarios.texto}</span>
                      <Marca dato={datos.horarios} avisos={avisos} />
                    </FilaContacto>
                  )}
                </dl>
                {datos.redes.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                    {datos.redes.map((r) => (
                      <li key={r.url}>
                        <TextLink href={r.url} nuevaPestana>
                          {UI.redes[r.red] ?? r.red}
                        </TextLink>
                      </li>
                    ))}
                  </ul>
                )}
              </address>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3 border-t border-border py-6 text-small text-fg-muted sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {nombre}
          </p>
          {legales.length > 0 && (
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {legales.map((l) => (
                <li key={l.id}>
                  <Link href={l.href} className="link-nav">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
    </footer>
  )
}
