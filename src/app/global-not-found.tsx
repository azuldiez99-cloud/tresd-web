import type { Metadata } from 'next'

import FrontendLayout from './(frontend)/layout'
import NoEncontrada from './(frontend)/not-found'
import { UI } from '@/lib/ui-strings'

// 404 de las URLs que no existen y de los notFound() de las páginas (docs/06 §13, docs/08 §1):
// con dos root layouts (sitio y panel) Next no puede armarla desde un solo layout, así que acá se
// compone con el layout del sitio y el mismo contenido que (frontend)/not-found.tsx.

export const metadata: Metadata = {
  title: UI.noEncontrada,
  robots: { index: false, follow: true },
}

export default function GlobalNotFound() {
  return (
    <FrontendLayout>
      <NoEncontrada />
    </FrontendLayout>
  )
}
