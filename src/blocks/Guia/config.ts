import type { Block } from 'payload'

// Bloques del cuerpo de una guía (Paso 5.4, D-043). No son secciones: van todos dentro de la misma
// columna de lectura, sin fondo propio, en el orden en que se cargan.

export const GuiaTexto: Block = {
  slug: 'guiaTexto',
  labels: { singular: 'Texto', plural: 'Textos' },
  fields: [
    {
      name: 'contenido',
      type: 'richText',
      label: 'Contenido',
      required: true,
      admin: {
        description:
          'Usá "Título 2" para cada tema: arman el índice "En esta guía". Párrafos cortos, de 2 a 4 líneas.',
      },
    },
  ],
}

export const GuiaMedidas: Block = {
  slug: 'guiaMedidas',
  labels: { singular: 'Tabla de medidas', plural: 'Tablas de medidas' },
  fields: [
    {
      name: 'titular',
      type: 'text',
      label: 'Título de la tabla',
      required: true,
      maxLength: 60,
      admin: { description: 'Ej.: "Medidas de referencia de un placard".' },
    },
    {
      name: 'filas',
      type: 'array',
      label: 'Filas',
      minRows: 2,
      maxRows: 12,
      required: true,
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'concepto',
              type: 'text',
              label: 'Qué se mide',
              required: true,
              maxLength: 60,
            },
            {
              name: 'medida',
              type: 'text',
              label: 'Medida',
              required: true,
              maxLength: 30,
              admin: { description: 'Con la unidad: "55 a 60 cm", "18 mm".' },
            },
          ],
        },
      ],
    },
    {
      name: 'nota',
      type: 'textarea',
      label: 'Nota al pie (opcional)',
      maxLength: 240,
      admin: { description: 'Ej.: "Son puntos de partida: en la medición las ajustamos."' },
    },
  ],
}

export const GuiaImagen: Block = {
  slug: 'guiaImagen',
  labels: { singular: 'Imagen', plural: 'Imágenes' },
  fields: [
    { name: 'imagen', type: 'upload', relationTo: 'media', label: 'Imagen', required: true },
    {
      name: 'epigrafe',
      type: 'text',
      label: 'Epígrafe (opcional)',
      maxLength: 160,
      admin: { description: 'Qué se ve y por qué importa. Nunca "foto de obra" si no lo es.' },
    },
  ],
}

export const bloquesGuia: Block[] = [GuiaTexto, GuiaMedidas, GuiaImagen]
