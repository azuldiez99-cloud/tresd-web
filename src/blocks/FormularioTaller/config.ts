import type { Block } from 'payload'

import { camposDeBloque } from '@/fields'

// Servicio de taller (Paso 5.7, D-050) · formulario #pedir. Los campos los fija el sitio.
export const FormularioTaller: Block = {
  slug: 'formularioTaller',
  labels: { singular: 'Formulario de taller', plural: 'Formularios de taller' },
  fields: [
    ...camposDeBloque(),
    { name: 'titular', type: 'text', label: 'Titular', required: true, maxLength: 60 },
    {
      name: 'texto',
      type: 'textarea',
      label: 'Texto',
      maxLength: 240,
      admin: { description: 'Qué conviene mandar y qué pasa después de enviar.' },
    },
    {
      name: 'queSigue',
      type: 'textarea',
      label: 'Qué sigue (después de enviar)',
      maxLength: 240,
      admin: {
        description:
          'Reemplaza al texto general de Ajustes → Formularios, que habla de la medición sin costo.',
      },
    },
  ],
}
