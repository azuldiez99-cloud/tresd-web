import type { Block } from 'payload'

import { camposDeBloque } from '@/fields'

export const Cita: Block = {
  slug: 'cita',
  labels: { singular: 'Frase destacada', plural: 'Frases destacadas' },
  fields: [
    ...camposDeBloque(),
    { name: 'frase', type: 'textarea', label: 'Frase', required: true, maxLength: 160 },
    { name: 'autor', type: 'text', label: 'Autor (opcional)' },
  ],
}
