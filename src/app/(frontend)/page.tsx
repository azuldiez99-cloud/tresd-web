import type { Metadata } from 'next'

import { RenderBlocks } from '@/components/sections/RenderBlocks'
import type { ContextoSeccion } from '@/components/sections/types'
import { JsonLd } from '@/components/seo/JsonLd'
import { mostrarAvisos } from '@/lib/ajustes'
import { datosDeContacto } from '@/lib/contacto'
import { getAjustes, getContacto, getHome } from '@/lib/queries/globales'
import { datosDelSitio } from '@/lib/seo/datos'
import { buildMetadata } from '@/lib/seo/metadata'
import { schemaNegocioLocal, schemaSitioWeb } from '@/lib/seo/schemas'
import { UI } from '@/lib/ui-strings'

export async function generateMetadata(): Promise<Metadata> {
  const home = await getHome()
  return buildMetadata({ ruta: '/', meta: home.meta, tituloAbsoluto: true })
}

/** Home armado con las secciones del global Home (docs/06 §2). */
export default async function HomePage() {
  const [home, ajustes, contacto, sitio] = await Promise.all([
    getHome(),
    getAjustes(),
    getContacto(),
    datosDelSitio(),
  ])
  const avisos = mostrarAvisos(ajustes)
  const datos = datosDeContacto(contacto, avisos)
  const contexto: ContextoSeccion = {
    mostrarAvisos: avisos,
    whatsapp: datos.whatsapp?.href ?? null,
    avisoIlustrativas: ajustes.avisoImagenesIlustrativas || UI.avisoImagenesIlustrativas,
    contacto: datos,
  }
  // El H1 es el titular del hero; si el hero está oculto, la página conserva un H1 con el nombre.
  const conHero = home.layout?.some((b) => b.blockType === 'hero' && !b.oculto) ?? false

  return (
    <>
      {!conHero && <h1 className="sr-only">{sitio.nombre}</h1>}
      <RenderBlocks bloques={home.layout} contexto={contexto} />
      <JsonLd data={[schemaSitioWeb(sitio), schemaNegocioLocal(sitio)]} />
    </>
  )
}
