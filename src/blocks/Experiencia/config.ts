import type { Block } from 'payload'

import { camposDeBloque, cta } from '@/fields'

// docs/06 §4.4
export const Experiencia: Block = {
  slug: 'experiencia',
  labels: { singular: 'Experiencia / proyectos', plural: 'Experiencia / proyectos' },
  fields: [
    ...camposDeBloque('carbon'),
    { name: 'titular', type: 'text', label: 'Titular', required: true, maxLength: 60 },
    { name: 'texto', type: 'textarea', label: 'Texto', maxLength: 240 },
    {
      name: 'proyectos',
      type: 'relationship',
      relationTo: 'proyectos',
      hasMany: true,
      minRows: 3,
      maxRows: 6,
      label: 'Proyectos (3 a 6)',
    },
    {
      name: 'cifras',
      type: 'array',
      label: 'Cifras (opcional)',
      maxRows: 3,
      admin: {
        description:
          'Solo datos confirmados por TRES D. Si no hay, dejalo vacío: no se muestra nada.',
      },
      fields: [
        { name: 'valor', type: 'text', label: 'Valor', required: true, maxLength: 12 },
        { name: 'descripcion', type: 'text', label: 'Descripción', required: true, maxLength: 60 },
      ],
    },
    cta('cta', 'Link'),
  ],
}
