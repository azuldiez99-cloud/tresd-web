import type { Block } from 'payload'

import { camposDeBloque, cta } from '@/fields'

// docs/06 §4.10
export const CtaPresupuesto: Block = {
  slug: 'ctaPresupuesto',
  labels: { singular: 'Llamado a presupuesto', plural: 'Llamados a presupuesto' },
  fields: [
    ...camposDeBloque('cobre'),
    { name: 'titular', type: 'text', label: 'Titular', required: true, maxLength: 60 },
    { name: 'texto', type: 'textarea', label: 'Texto (opcional)', maxLength: 160 },
    cta('ctaPrimario', 'Botón'),
    {
      name: 'mostrarWhatsApp',
      type: 'checkbox',
      label: 'Mostrar link de WhatsApp',
      defaultValue: true,
    },
  ],
}
