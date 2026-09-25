import type { Block } from 'payload'

import { camposDeBloque, cta } from '@/fields'

// docs/06 §4.9 · caso de 85 departamentos
export const ProyectoDestacado: Block = {
  slug: 'proyectoDestacado',
  labels: { singular: 'Proyecto destacado', plural: 'Proyectos destacados' },
  fields: [
    ...camposDeBloque('carbon'),
    {
      name: 'proyecto',
      type: 'relationship',
      relationTo: 'proyectos',
      label: 'Proyecto',
      required: true,
    },
    { name: 'titular', type: 'text', label: 'Titular', required: true, maxLength: 60 },
    { name: 'bajada', type: 'textarea', label: 'Bajada', maxLength: 200 },
    {
      name: 'imagenesSeleccionadas',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      minRows: 4,
      maxRows: 9,
      label: 'Imágenes del mosaico (4 a 9)',
      admin: {
        description: 'Si no son fotos reales, el sitio muestra el aviso "Imágenes ilustrativas".',
      },
    },
    cta('ctaPrimario', 'Botón principal'),
    cta('ctaSecundario', 'Botón secundario'),
  ],
}
