import type { Block } from 'payload'

import { camposDeBloque, cta } from '@/fields'

// docs/06 §4.1 · texto en docs/01 §3.2 (D-016)
export const Hero: Block = {
  slug: 'hero',
  labels: { singular: 'Portada (hero)', plural: 'Portadas' },
  fields: [
    ...camposDeBloque(),
    {
      name: 'titular',
      type: 'text',
      label: 'Titular',
      required: true,
      maxLength: 60,
      admin: {
        description: 'Máx. 8 palabras. Tiene que entenderse en 5 segundos qué hace TRES D.',
      },
    },
    {
      name: 'bajada',
      type: 'textarea',
      label: 'Bajada',
      maxLength: 160,
      admin: { description: 'Qué + para quién + dónde, en una o dos líneas (máx. 25 palabras).' },
    },
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      label: 'Imagen o video',
      required: true,
      admin: {
        description:
          'Ambiente terminado con el mueble como protagonista. Imagen horizontal ≥ 2560 px; definí el punto focal para el recorte mobile.',
      },
    },
    {
      name: 'tonoHeader',
      type: 'radio',
      label: 'Menú sobre la imagen (tablet y desktop)',
      defaultValue: 'claro',
      options: [
        { label: 'Texto claro (foto oscura arriba)', value: 'claro' },
        { label: 'Texto oscuro (foto clara arriba)', value: 'oscuro' },
      ],
      admin: {
        layout: 'horizontal',
        description:
          'Arriba de todo el menú es transparente. Elegí el tono que se lea mejor sobre la parte de arriba de la foto; con texto claro se suma una sombra suave.',
      },
    },
    {
      name: 'poster',
      type: 'upload',
      relationTo: 'media',
      label: 'Imagen de portada del video',
      admin: {
        description:
          'Solo si subiste un video: se muestra mientras carga o si se reduce el movimiento.',
      },
    },
    cta('ctaPrimario', 'Botón principal'),
    {
      name: 'accesoB2B',
      type: 'group',
      label: 'Acceso para constructoras',
      admin: { description: 'Línea de texto con link debajo del botón (D-017).' },
      fields: [
        {
          name: 'texto',
          type: 'text',
          label: 'Texto',
          admin: { description: 'Ej.: "¿Sos constructora o desarrolladora?"' },
        },
        cta('cta', 'Link'),
      ],
    },
  ],
}
