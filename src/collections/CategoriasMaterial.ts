import type { CollectionConfig } from 'payload'

import { anyone, isEditorOrAdmin } from '@/access'
import { slug } from '@/fields'
import { revalidarColeccion } from '@/hooks/revalidate'

const revalidacion = revalidarColeccion(() => ({ tags: ['materiales'], paths: ['/materiales'] }))

// Familias de placas: Maderas · Lisos · Texturados · Especiales (D-014, editable).
export const CategoriasMaterial: CollectionConfig = {
  slug: 'categoriasMaterial',
  labels: { singular: 'Familia de placas', plural: 'Familias de placas' },
  orderable: true,
  admin: { group: 'Catálogo', useAsTitle: 'nombre', defaultColumns: ['nombre', 'slug'] },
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
    {
      name: 'descripcion',
      type: 'text',
      label: 'Descripción corta',
      maxLength: 140,
      admin: { description: 'Una línea que presenta la familia al filtrar por ella (R-03).' },
    },
    { name: 'imagen', type: 'upload', relationTo: 'media', label: 'Imagen (opcional)' },
  ],
}
