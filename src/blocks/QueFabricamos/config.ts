import type { Block } from 'payload'

import { camposDeBloque, cta } from '@/fields'

// docs/06 §4.5 · D-020
export const QueFabricamos: Block = {
  slug: 'queFabricamos',
  labels: { singular: 'Qué fabricamos', plural: 'Qué fabricamos' },
  fields: [
    ...camposDeBloque(),
    { name: 'titular', type: 'text', label: 'Titular', required: true, maxLength: 60 },
    {
      name: 'tipologias',
      type: 'relationship',
      relationTo: 'tipologias',
      hasMany: true,
      minRows: 3,
      label: 'Tipologías (en el orden en que se muestran)',
    },
    {
      name: 'tarjetaObras',
      type: 'group',
      label: 'Tarjeta "Obras de múltiples unidades"',
      admin: { description: 'Lleva a /constructoras. Dejá el título vacío para no mostrarla.' },
      fields: [
        { name: 'titulo', type: 'text', label: 'Título', maxLength: 40 },
        { name: 'imagen', type: 'upload', relationTo: 'media', label: 'Imagen' },
        cta('cta', 'Link'),
      ],
    },
    {
      name: 'variante',
      type: 'select',
      label: 'Composición',
      defaultValue: 'mosaico',
      options: [
        { label: 'Mosaico editorial', value: 'mosaico' },
        { label: 'Tira horizontal', value: 'tira' },
      ],
    },
    cta('cta', 'Link a todas las tipologías'),
  ],
}
