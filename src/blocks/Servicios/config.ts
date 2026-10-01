import type { Block } from 'payload'

import { camposDeBloque, cta } from '@/fields'

// docs/06 §4.3 · servicios por tipo de cliente (D-020)
export const Servicios: Block = {
  slug: 'servicios',
  labels: { singular: 'Servicios por cliente', plural: 'Servicios por cliente' },
  fields: [
    ...camposDeBloque('lino'),
    { name: 'titular', type: 'text', label: 'Titular', required: true, maxLength: 60 },
    {
      name: 'items',
      type: 'array',
      label: 'Tipos de cliente',
      minRows: 2,
      maxRows: 5,
      admin: {
        description:
          'Particulares, arquitectos y estudios, constructoras, empresas, carpinteros y profesionales.',
      },
      fields: [
        { name: 'titulo', type: 'text', label: 'Título', required: true, maxLength: 40 },
        { name: 'frase', type: 'text', label: 'Frase', maxLength: 140 },
        { name: 'imagen', type: 'upload', relationTo: 'media', label: 'Imagen', required: true },
        cta('cta', 'Link'),
      ],
    },
  ],
}
