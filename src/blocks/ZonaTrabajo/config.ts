import type { Block } from 'payload'

import { camposDeBloque, cta } from '@/fields'

// docs/06 §9 · las localidades salen del global Contacto (Zona de trabajo), no se cargan acá
export const ZonaTrabajo: Block = {
  slug: 'zonaTrabajo',
  labels: { singular: 'Zona de trabajo', plural: 'Zona de trabajo' },
  fields: [
    ...camposDeBloque(),
    { name: 'titular', type: 'text', label: 'Titular', required: true, maxLength: 60 },
    {
      name: 'texto',
      type: 'textarea',
      label: 'Texto',
      maxLength: 240,
      admin: { description: 'Las localidades se editan en Contacto → Localidades donde trabajan.' },
    },
    cta('cta', 'Link (opcional)'),
  ],
}
