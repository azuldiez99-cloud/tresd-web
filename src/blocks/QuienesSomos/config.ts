import type { Block } from 'payload'

import { camposDeBloque, cta } from '@/fields'

// docs/06 §4.2
export const QuienesSomos: Block = {
  slug: 'quienesSomos',
  labels: { singular: 'Quiénes somos', plural: 'Quiénes somos' },
  fields: [
    ...camposDeBloque(),
    { name: 'eyebrow', type: 'text', label: 'Etiqueta superior', maxLength: 40 },
    { name: 'titular', type: 'text', label: 'Titular', required: true, maxLength: 60 },
    {
      name: 'texto',
      type: 'textarea',
      label: 'Texto',
      maxLength: 400,
      admin: { description: 'Quiénes son y cómo trabajan, en hechos. Sin historia cronológica.' },
    },
    {
      name: 'imagenes',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      minRows: 2,
      maxRows: 3,
      label: 'Imágenes (2 a 3)',
    },
    {
      name: 'puntos',
      type: 'array',
      label: 'Puntos',
      minRows: 3,
      maxRows: 4,
      fields: [
        { name: 'titulo', type: 'text', label: 'Título corto', required: true, maxLength: 32 },
        { name: 'frase', type: 'text', label: 'Frase', maxLength: 120 },
      ],
    },
    cta('cta', 'Link (opcional)'),
  ],
}
