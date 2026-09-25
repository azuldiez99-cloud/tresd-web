import type { CollectionConfig } from 'payload'

import { anyone, isEditorOrAdmin } from '@/access'
import { slug } from '@/fields'
import { revalidarColeccion } from '@/hooks/revalidate'

const revalidacion = revalidarColeccion(() => ({ tags: ['materiales'], paths: ['/materiales'] }))

// Acabados de placa (mate, poro, soft-touch…). Colección en lugar de lista en Ajustes: D-025.
export const AcabadosMaterial: CollectionConfig = {
  slug: 'acabadosMaterial',
  labels: { singular: 'Acabado', plural: 'Acabados' },
  orderable: true,
  admin: { group: 'Catálogo', useAsTitle: 'nombre' },
  access: {
    read: anyone,
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isEditorOrAdmin,
  },
  hooks: { afterChange: [revalidacion.afterChange], afterDelete: [revalidacion.afterDelete] },
  fields: [
    { name: 'nombre', type: 'text', label: 'Nombre', required: true, maxLength: 30 },
    slug('nombre'),
  ],
}
