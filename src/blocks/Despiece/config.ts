import type { Block } from 'payload'

import { camposDeBloque } from '@/fields'

// Servicio de taller (Paso 5.7, D-050) · qué hay que mandar y un despiece de ejemplo en una tabla.
export const Despiece: Block = {
  slug: 'despiece',
  labels: { singular: 'Qué necesitamos (lista y despiece)', plural: 'Qué necesitamos' },
  fields: [
    ...camposDeBloque(),
    { name: 'titular', type: 'text', label: 'Titular', required: true, maxLength: 60 },
    { name: 'texto', type: 'textarea', label: 'Texto (opcional)', maxLength: 240 },
    {
      name: 'items',
      type: 'array',
      label: 'Lo que hay que mandar',
      minRows: 2,
      maxRows: 8,
      admin: { description: 'En orden. La numeración la pone el sitio.' },
      fields: [
        { name: 'titulo', type: 'text', label: 'Título', required: true, maxLength: 40 },
        { name: 'detalle', type: 'text', label: 'Detalle', maxLength: 160 },
      ],
    },
    {
      name: 'ejemplo',
      type: 'group',
      label: 'Despiece de ejemplo',
      admin: {
        description:
          'Una tabla chica para que se vea cómo armar el despiece. Las columnas son fijas: pieza, medidas, cantidad y canto.',
      },
      fields: [
        {
          name: 'titulo',
          type: 'text',
          label: 'Título de la tabla',
          maxLength: 80,
          admin: { description: 'Ej.: "Ejemplo: bajo mesada de 60 cm".' },
        },
        {
          name: 'filas',
          type: 'array',
          label: 'Piezas',
          maxRows: 10,
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'pieza', type: 'text', label: 'Pieza', required: true, maxLength: 32 },
                {
                  name: 'medidas',
                  type: 'text',
                  label: 'Medidas (mm)',
                  required: true,
                  maxLength: 24,
                  admin: { description: 'Ej.: 720 × 560' },
                },
                { name: 'cantidad', type: 'number', label: 'Cantidad', required: true, min: 1 },
                { name: 'canto', type: 'text', label: 'Canto', maxLength: 32 },
              ],
            },
          ],
        },
      ],
    },
  ],
}
