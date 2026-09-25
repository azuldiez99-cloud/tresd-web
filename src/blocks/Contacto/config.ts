import type { Block } from 'payload'

import { camposDeBloque, cta } from '@/fields'

// docs/06 §4.11 · sin formulario en el home (D-022); los datos salen del global Contacto
export const Contacto: Block = {
  slug: 'contacto',
  labels: { singular: 'Contacto', plural: 'Contacto' },
  fields: [
    ...camposDeBloque(),
    { name: 'titular', type: 'text', label: 'Titular', required: true, maxLength: 60 },
    cta('cta', 'Botón'),
    {
      type: 'row',
      fields: [
        {
          name: 'mostrarDatos',
          type: 'checkbox',
          label: 'Mostrar datos de contacto',
          defaultValue: true,
        },
        { name: 'mostrarMapa', type: 'checkbox', label: 'Mostrar mapa', defaultValue: true },
      ],
    },
  ],
}
