import type { Block } from 'payload'

import { camposDeBloque } from '@/fields'

export const Galeria: Block = {
  slug: 'galeria',
  labels: { singular: 'Galería', plural: 'Galerías' },
  fields: [
    ...camposDeBloque(),
    { name: 'titular', type: 'text', label: 'Titular (opcional)', maxLength: 60 },
    {
      name: 'imagenes',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      minRows: 2,
      maxRows: 12,
      required: true,
      label: 'Imágenes (2 a 12)',
    },
  ],
}
