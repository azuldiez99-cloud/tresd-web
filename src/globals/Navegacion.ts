import type { GlobalConfig } from 'payload'

import { anyone, isEditorOrAdmin } from '@/access'
import { cta, link } from '@/fields'
import { revalidarGlobal } from '@/hooks/revalidate'

// Menú principal (docs/06 §1.4, D-021).
export const Navegacion: GlobalConfig = {
  slug: 'navegacion',
  label: 'Navegación',
  admin: { group: 'Configuración' },
  access: { read: anyone, update: isEditorOrAdmin },
  hooks: { afterChange: [revalidarGlobal({ tags: ['navegacion'], layout: true })] },
  fields: [
    {
      name: 'items',
      type: 'array',
      label: 'Ítems del menú',
      maxRows: 7,
      admin: { description: 'Máximo 6 ítems + el botón (D-021).' },
      fields: [
        { name: 'label', type: 'text', label: 'Texto', required: true, maxLength: 24 },
        link('link', 'Destino'),
        {
          name: 'hijos',
          type: 'array',
          label: 'Submenú (opcional)',
          fields: [
            { name: 'label', type: 'text', label: 'Texto', required: true, maxLength: 32 },
            link('link', 'Destino'),
          ],
        },
        {
          name: 'soloMobile',
          type: 'checkbox',
          label: 'Solo en el menú mobile',
          defaultValue: false,
          admin: { description: 'Ej.: Nosotros (D-021).' },
        },
      ],
    },
    cta('ctaHeader', 'Botón del header'),
    {
      name: 'ctaHeaderMobile',
      type: 'text',
      label: 'Texto corto del botón en mobile',
      maxLength: 14,
      defaultValue: 'Presupuesto',
    },
  ],
}
