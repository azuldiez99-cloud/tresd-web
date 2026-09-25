import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { WhatsApp } from '@/components/layout/WhatsApp'
import { JsonLd } from '@/components/seo/JsonLd'
import { getAjustes } from '@/lib/queries/globales'
import { datosDelSitio } from '@/lib/seo/datos'
import { schemaOrganizacion } from '@/lib/seo/schemas'
import { sitioIndexable, urlDelSitio } from '@/lib/seo/sitio'
import { UI } from '@/lib/ui-strings'
import { fontVariables } from '@/styles/fonts'
import '@/styles/globals.css'

/**
 * Base común. Cada página completa lo suyo con buildMetadata() (título, descripción, canonical,
 * imagen); esto cubre lo que no tiene página propia, como el 404.
 */
export async function generateMetadata(): Promise<Metadata> {
  const ajustes = await getAjustes()
  const nombre = ajustes.nombreSitio ?? undefined
  return {
    metadataBase: new URL(urlDelSitio()),
    applicationName: nombre,
    title: nombre,
    description: ajustes.seoPorDefecto?.descripcion ?? undefined,
    robots: sitioIndexable() ? undefined : { index: false, follow: false },
    openGraph: { locale: 'es_AR', siteName: nombre },
  }
}

export default async function FrontendLayout({ children }: { children: ReactNode }) {
  const sitio = await datosDelSitio()
  return (
    <html lang="es-AR" className={fontVariables} data-scroll-behavior="smooth">
      <body>
        {/* Primer elemento enfocable de cada página (docs/10 §1.1). */}
        <a href="#contenido" className="skip-link">
          {UI.saltarAlContenido}
        </a>
        <Header />
        {/* El header es fijo: el contenido arranca debajo. Un hero a sangre sube con -mt-header. */}
        <main id="contenido" tabIndex={-1} className="pt-header focus:outline-none">
          {children}
        </main>
        <Footer />
        <WhatsApp />
        <JsonLd data={schemaOrganizacion(sitio)} />
      </body>
    </html>
  )
}
