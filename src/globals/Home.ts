import type { GlobalConfig } from 'payload'

import { isEditorOrAdmin, publishedOrLoggedIn } from '@/access'
import { bloquesHome } from '@/blocks'
import { revalidarGlobal } from '@/hooks/revalidate'
import { validarRitmo } from '@/lib/ritmo'

// Home armado con bloques: reordenar, ocultar y editar cada sección (docs/05 §4, docs/06 §2).
export const Home: GlobalConfig = {
  slug: 'home',
  label: 'Home',
  admin: {
    group: 'Contenido',
    description:
      'Orden por defecto: portada, quiénes somos, servicios, experiencia, qué fabricamos, materiales, fabricación, proceso, proyecto destacado, presupuesto, contacto. No repitas el mismo fondo en dos secciones seguidas.',
  },
  access: {
    read: publishedOrLoggedIn,
    update: isEditorOrAdmin,
  },
  versions: { drafts: true, max: 20 },
  hooks: { afterChange: [revalidarGlobal({ tags: ['home'], paths: ['/'] })] },
  fields: [
    {
      name: 'layout',
      type: 'blocks',
      label: 'Secciones',
      blocks: bloquesHome,
      validate: (valor: unknown) => validarRitmo(valor as Parameters<typeof validarRitmo>[0]),
    },
  ],
}
