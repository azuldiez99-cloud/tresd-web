import type { Block } from 'payload'

import { camposDeBloque } from '@/fields'

// Solo preguntas y respuestas reales (docs/08 §4)
export const PreguntasFrecuentes: Block = {
  slug: 'preguntasFrecuentes',
  // Nombre corto en la base: los de las versiones superaban el límite de 63 caracteres de Postgres.
  dbName: 'faq',
  labels: { singular: 'Preguntas frecuentes', plural: 'Preguntas frecuentes' },
  fields: [
    ...camposDeBloque(),
    { name: 'titular', type: 'text', label: 'Titular', maxLength: 60 },
    {
      name: 'preguntas',
      type: 'array',
      label: 'Preguntas',
      minRows: 1,
      fields: [
        { name: 'pregunta', type: 'text', label: 'Pregunta', required: true },
        { name: 'respuesta', type: 'textarea', label: 'Respuesta', required: true },
      ],
    },
  ],
}
