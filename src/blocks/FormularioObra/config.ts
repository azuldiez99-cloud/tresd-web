import type { Block } from 'payload'

import { camposDeBloque } from '@/fields'

// docs/09 §4.2 · formulario B2B de /constructoras (#cotizar). Los campos los fija el sitio.
export const FormularioObra: Block = {
  slug: 'formularioObra',
  labels: { singular: 'Formulario de obra', plural: 'Formularios de obra' },
  fields: [
    ...camposDeBloque(),
    { name: 'titular', type: 'text', label: 'Titular', required: true, maxLength: 60 },
    {
      name: 'texto',
      type: 'textarea',
      label: 'Texto',
      maxLength: 240,
      admin: { description: 'Qué conviene contar y qué pasa después de enviar.' },
    },
  ],
}
