import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { WhatsApp } from '@/components/layout/WhatsApp'
import { UI } from '@/lib/ui-strings'
import { fontVariables } from '@/styles/fonts'
import '@/styles/globals.css'

// Temporal (Paso 1.1): la metadata sale del CMS con buildMetadata() en el Paso 1.7.
export const metadata: Metadata = {
  title: 'TRES D Amoblamientos',
  robots: { index: false, follow: false },
}

export default function FrontendLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-AR" className={fontVariables}>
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
      </body>
    </html>
  )
}
