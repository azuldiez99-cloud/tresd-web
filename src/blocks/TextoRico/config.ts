import type { Block } from 'payload'

import { camposDeBloque } from '@/fields'

export const TextoRico: Block = {
  slug: 'textoRico',
  labels: { singular: 'Texto', plural: 'Textos' },
  fields: [
    ...camposDeBloque(),
    { name: 'contenido', type: 'richText', label: 'Contenido', required: true },
  ],
}
