import type { Block } from 'payload'

import { camposDeBloque } from '@/fields'

export const ImagenCompleta: Block = {
  slug: 'imagenCompleta',
  labels: { singular: 'Imagen a pantalla completa', plural: 'Imágenes a pantalla completa' },
  fields: [
    ...camposDeBloque(),
    { name: 'imagen', type: 'upload', relationTo: 'media', label: 'Imagen', required: true },
    { name: 'epigrafe', type: 'text', label: 'Epígrafe (opcional)' },
  ],
}
