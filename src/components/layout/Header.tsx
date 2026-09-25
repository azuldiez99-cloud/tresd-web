import { mostrarAvisos } from '@/lib/ajustes'
import { datosDeContacto } from '@/lib/contacto'
import { resolverCta } from '@/lib/links'
import { mediaDesdeCMS } from '@/lib/media'
import { navDesdeCMS } from '@/lib/navegacion'
import { getAjustes, getContacto, getNavegacion } from '@/lib/queries/globales'

import { HeaderShell } from './HeaderShell.client'

/** Header global: lee Navegación, Contacto y Ajustes y pasa datos ya resueltos al cliente. */
export async function Header() {
  const [navegacion, contacto, ajustes] = await Promise.all([
    getNavegacion(),
    getContacto(),
    getAjustes(),
  ])
  const datos = datosDeContacto(contacto, mostrarAvisos(ajustes))

  return (
    <HeaderShell
      nombre={ajustes.nombreSitio ?? ''}
      logo={mediaDesdeCMS(ajustes.marca?.logo)}
      logoSobreOscuro={mediaDesdeCMS(ajustes.marca?.logoSobreOscuro)}
      items={navDesdeCMS(navegacion)}
      cta={resolverCta(navegacion.ctaHeader, datos.whatsapp?.href ?? null)}
      ctaMobile={navegacion.ctaHeaderMobile ?? undefined}
      telefono={datos.telefono}
      whatsapp={datos.whatsapp}
    />
  )
}
