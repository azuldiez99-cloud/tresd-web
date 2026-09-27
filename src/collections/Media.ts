import type { CollectionConfig } from 'payload'

import { anyone, isEditorOrAdmin } from '@/access'
import { esPlaceholder } from '@/fields'
import { generarBlurDataURL } from '@/hooks/blurDataURL'
import { revalidarColeccion } from '@/hooks/revalidate'

const revalidacion = revalidarColeccion(() => ({ tags: ['media'], layout: true }))

// Biblioteca de imágenes y videos (docs/05 §3, docs/11).
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Archivo', plural: 'Biblioteca' },
  admin: {
    group: 'Biblioteca',
    useAsTitle: 'alt',
    defaultColumns: ['filename', 'alt', 'tipoOrigen', 'esPlaceholder', 'updatedAt'],
    description:
      'Subí originales grandes (≥ 2560 px de ancho para pantalla completa, ≥ 1600 px para el resto). El sitio genera los tamaños.',
  },
  access: {
    read: anyone,
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isEditorOrAdmin,
  },
  hooks: {
    beforeChange: [generarBlurDataURL],
    afterChange: [revalidacion.afterChange],
    afterDelete: [revalidacion.afterDelete],
  },
  upload: {
    mimeTypes: [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/avif',
      'image/svg+xml',
      'video/mp4',
      'video/webm',
    ],
    focalPoint: true,
    imageSizes: [480, 768, 1080, 1440, 1920, 2560].map((width) => ({
      name: `w${width}`,
      width,
      withoutEnlargement: true,
    })),
    adminThumbnail: 'w480',
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Texto alternativo',
      required: true,
      admin: {
        description:
          'Qué se ve en la imagen, en una frase concreta ("Cocina en melamina roble con isla y alacenas hasta el techo"). Si es decorativa, escribí "decorativa".',
      },
    },
    {
      name: 'tipoOrigen',
      type: 'select',
      label: 'Origen de la imagen',
      required: true,
      options: [
        { label: 'Foto real', value: 'foto-real' },
        { label: 'Imagen generada', value: 'generada' },
        { label: 'Render', value: 'render' },
        { label: 'Stock', value: 'stock' },
        { label: 'Gráfica o logo', value: 'grafica' },
      ],
      admin: {
        position: 'sidebar',
        description:
          'Obligatorio. Las imágenes que no son foto real nunca se presentan como foto de una obra (docs/11 §4).',
      },
    },
    { name: 'caption', type: 'text', label: 'Epígrafe (opcional)' },
    { name: 'credito', type: 'text', label: 'Crédito (opcional)' },
    esPlaceholder,
    {
      name: 'blurDataURL',
      type: 'text',
      admin: { hidden: true },
    },
  ],
}
