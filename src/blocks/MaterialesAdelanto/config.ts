import type { Block } from 'payload'

import { camposDeBloque, cta } from '@/fields'

// docs/06 §4.6
export const MaterialesAdelanto: Block = {
  slug: 'materialesAdelanto',
  labels: { singular: 'Materiales (adelanto)', plural: 'Materiales (adelanto)' },
  fields: [
    ...camposDeBloque('lino'),
    { name: 'titular', type: 'text', label: 'Titular', required: true, maxLength: 60 },
    { name: 'texto', type: 'textarea', label: 'Texto', maxLength: 240 },
    {
      name: 'seleccion',
      type: 'radio',
      label: 'Qué placas mostrar',
      defaultValue: 'destacados',
      options: [
        { label: 'Las marcadas como destacadas', value: 'destacados' },
        { label: 'Elegirlas a mano', value: 'manual' },
      ],
    },
    {
      name: 'materiales',
      type: 'relationship',
      relationTo: 'materiales',
      hasMany: true,
      minRows: 6,
      maxRows: 12,
      label: 'Placas (6 a 12)',
      admin: { condition: (_, s) => s?.seleccion === 'manual' },
    },
    cta('cta', 'Link al catálogo'),
  ],
}
