import type { Metadata } from 'next'
import type { ReactNode } from 'react'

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
      <body>{children}</body>
    </html>
  )
}
