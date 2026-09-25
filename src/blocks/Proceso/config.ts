import type { Block } from 'payload'

import { camposDeBloque } from '@/fields'

// docs/06 §4.8 · el número de cada paso lo pone el sitio
export const Proceso: Block = {
  slug: 'proceso',
  labels: { singular: 'Proceso', plural: 'Procesos' },
  fields: [
    ...camposDeBloque(),
    { name: 'titular', type: 'text', label: 'Titular', required: true, maxLength: 60 },
    {
      name: 'pasos',
      type: 'array',
      label: 'Pasos',
      minRows: 3,
      maxRows: 7,
      admin: { description: 'En orden. La numeración (01, 02…) la pone el sitio.' },
      fields: [
        { name: 'titulo', type: 'text', label: 'Título', required: true, maxLength: 40 },
        { name: 'frase', type: 'text', label: 'Frase', maxLength: 140 },
        { name: 'imagen', type: 'upload', relationTo: 'media', label: 'Imagen' },
      ],
    },
  ],
}
