import Link from 'next/link'

import { Container } from '@/components/ui'
import { mostrarAvisos } from '@/lib/ajustes'
import { datosDeContacto } from '@/lib/contacto'
import { resolverCta, resolverLink } from '@/lib/links'
import { mediaDesdeCMS } from '@/lib/media'
import { getAjustes, getContacto, getFooter } from '@/lib/queries/globales'
import { UI } from '@/lib/ui-strings'

import { BotonCta } from './BotonCta.client'
import { EnlaceWhatsApp } from './EnlaceWhatsApp'
import { ListaContacto } from './ListaContacto'
import { Logo } from './Logo'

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
          <div className="footer-llamado grid gap-8 border-b border-border pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
            {footer.frase && (
              <p className="text-h2 text-fg-heading lg:col-span-7">{footer.frase}</p>
            )}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
              {cta && <BotonCta cta={cta} anchoCompleto />}
              {datos.whatsapp && <EnlaceWhatsApp href={datos.whatsapp.href} />}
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
                  <ul className="mt-3">
                    {col.links.map((l) => (
                      <li key={l.id}>
                        <Link
                          href={l.href}
                          className="link-nav inline-flex min-h-11 min-w-11 items-center"
                        >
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
              <div className="mt-4">
                <ListaContacto datos={datos} avisos={avisos} />
              </div>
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
                  <Link href={l.href} className="link-nav area-tactil">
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
