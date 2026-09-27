import type { Block } from 'payload'

import { camposDeBloque, cta } from '@/fields'

// docs/06 §4.7 · solo maquinaria confirmada (PH-015)
export const Fabricacion: Block = {
  slug: 'fabricacion',
  labels: { singular: 'Fabricación propia', plural: 'Fabricación propia' },
  fields: [
    ...camposDeBloque('nogal'),
    { name: 'titular', type: 'text', label: 'Titular', required: true, maxLength: 60 },
    { name: 'texto', type: 'textarea', label: 'Texto', maxLength: 240 },
    {
      name: 'video',
      type: 'upload',
      relationTo: 'media',
      label: 'Video corto del taller (opcional)',
    },
    {
      name: 'capacidades',
      type: 'array',
      label: 'Capacidades',
      minRows: 3,
      maxRows: 8,
      admin: {
        description:
          'Cada una con foto real de la pieza o del proceso (corte, CNC, canteado, armado, instalación). Nada de íconos ni fotos de stock.',
      },
      fields: [
        { name: 'nombre', type: 'text', label: 'Nombre', required: true, maxLength: 32 },
        { name: 'frase', type: 'text', label: 'Frase técnica', maxLength: 140 },
        { name: 'imagen', type: 'upload', relationTo: 'media', label: 'Imagen', required: true },
      ],
    },
    cta('cta', 'Link'),
  ],
}
