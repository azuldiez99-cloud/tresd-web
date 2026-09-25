import type { Metadata } from 'next'

import { JsonLd } from '@/components/seo/JsonLd'
import { getHome } from '@/lib/queries/globales'
import { datosDelSitio } from '@/lib/seo/datos'
import { buildMetadata } from '@/lib/seo/metadata'
import { schemaNegocioLocal, schemaSitioWeb } from '@/lib/seo/schemas'

export async function generateMetadata(): Promise<Metadata> {
  const home = await getHome()
  return buildMetadata({ ruta: '/', meta: home.meta, tituloAbsoluto: true })
}

// Temporal (Paso 1.1): el home real se arma con bloques del CMS en la Fase 2.
export default async function HomePage() {
  const sitio = await datosDelSitio()
  return (
    <>
      <div className="grid min-h-[60svh] place-items-center p-6">
        <h1 className="text-h2">TRES D Amoblamientos</h1>
      </div>
      <JsonLd data={[schemaSitioWeb(sitio), schemaNegocioLocal(sitio)]} />
    </>
  )
}
