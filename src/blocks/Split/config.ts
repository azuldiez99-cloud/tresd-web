import type { Block } from 'payload'

import { camposDeBloque, cta } from '@/fields'

export const Split: Block = {
  slug: 'split',
  labels: { singular: 'Texto + imagen', plural: 'Texto + imagen' },
  fields: [
    ...camposDeBloque(),
    { name: 'titular', type: 'text', label: 'Titular', required: true, maxLength: 60 },
    { name: 'texto', type: 'richText', label: 'Texto' },
    { name: 'imagen', type: 'upload', relationTo: 'media', label: 'Imagen', required: true },
    {
      name: 'imagenA',
      type: 'select',
      label: 'Imagen a la',
      defaultValue: 'derecha',
      options: [
        { label: 'Derecha', value: 'derecha' },
        { label: 'Izquierda', value: 'izquierda' },
      ],
    },
    cta('cta', 'Botón (opcional)'),
  ],
}
