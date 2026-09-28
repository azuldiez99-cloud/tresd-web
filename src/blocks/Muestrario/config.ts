import type { Block } from 'payload'

import { camposDeBloque, cta } from '@/fields'

const AYUDA_NUMEROS =
  'Se completan solos con el catálogo publicado: {total} diseños, {decena} el total redondeado hacia abajo a la decena, {lineas} líneas y {rh} resistentes a la humedad.'

const fila = (name: string, label: string) => ({
  name,
  type: 'relationship' as const,
  relationTo: 'materiales' as const,
  hasMany: true,
  label,
  admin: {
    description:
      'En el orden en que aparecen. Las placas sin foto o no disponibles no se muestran. Si las dos filas quedan vacías, se reparten las placas del catálogo.',
  },
})

// Muestrario animado de placas (Paso 5.2d): dos filas que se desplazan, datos del catálogo y link.
export const Muestrario: Block = {
  slug: 'muestrario',
  labels: { singular: 'Muestrario de placas', plural: 'Muestrarios de placas' },
  fields: [
    ...camposDeBloque('lino'),
    { name: 'eyebrow', type: 'text', label: 'Etiqueta superior', maxLength: 40 },
    {
      name: 'titular',
      type: 'text',
      label: 'Titular',
      required: true,
      maxLength: 60,
      admin: { description: AYUDA_NUMEROS },
    },
    { name: 'texto', type: 'textarea', label: 'Bajada', maxLength: 160 },
    fila('fila1', 'Fila 1 (se desplaza hacia la izquierda)'),
    fila('fila2', 'Fila 2 (se desplaza hacia la derecha)'),
    {
      name: 'datos',
      type: 'text',
      label: 'Línea de datos',
      maxLength: 120,
      admin: { description: AYUDA_NUMEROS },
    },
    cta('cta', 'Link al catálogo'),
  ],
}
