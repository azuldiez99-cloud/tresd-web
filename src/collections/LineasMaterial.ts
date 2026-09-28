import type { CollectionConfig } from 'payload'

import { anyone, isEditorOrAdmin } from '@/access'
import { slug } from '@/fields'
import { revalidarColeccion } from '@/hooks/revalidate'

const revalidacion = revalidarColeccion(() => ({ tags: ['materiales'], paths: ['/materiales'] }))

// Líneas del fabricante (Imperial, Nórdica…): una sección de /materiales cada una, en este orden (D-048).
export const LineasMaterial: CollectionConfig = {
  slug: 'lineasMaterial',
  labels: { singular: 'Línea de placas', plural: 'Líneas de placas' },
  orderable: true,
  admin: {
    group: 'Catálogo',
    useAsTitle: 'nombre',
    defaultColumns: ['nombre', 'bajada'],
    description: 'El orden de esta lista es el orden de las secciones en /materiales.',
  },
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
      name: 'bajada',
      type: 'textarea',
      label: 'Bajada',
      maxLength: 160,
      admin: { description: 'Una o dos líneas debajo del nombre: qué tiene de propio la línea.' },
    },
  ],
}
