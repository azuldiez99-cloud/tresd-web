import type { CollectionConfig } from 'payload'

import { anyone, isEditorOrAdmin } from '@/access'
import { esPlaceholder, slug } from '@/fields'
import { revalidarColeccion } from '@/hooks/revalidate'
import { TONOS } from '@/lib/materiales'

const revalidacion = revalidarColeccion(() => ({
  tags: ['materiales'],
  paths: ['/materiales', '/'],
}))

// Catálogo de placas (docs/05 §3, D-009, D-014). Nombres comerciales solo si TRES D los confirmó (PH-016).
export const Materiales: CollectionConfig = {
  slug: 'materiales',
  labels: { singular: 'Placa', plural: 'Placas' },
  orderable: true,
  admin: {
    group: 'Catálogo',
    useAsTitle: 'nombre',
    defaultColumns: ['imagenTextura', 'nombre', 'familia', 'tono', 'disponible', 'esPlaceholder'],
    listSearchableFields: ['nombre', 'codigo', 'marca'],
  },
  access: {
    read: anyone,
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isEditorOrAdmin,
  },
  hooks: { afterChange: [revalidacion.afterChange], afterDelete: [revalidacion.afterDelete] },
  fields: [
    { name: 'nombre', type: 'text', label: 'Nombre', required: true, maxLength: 60 },
    slug('nombre'),
    {
      type: 'row',
      fields: [
        { name: 'codigo', type: 'text', label: 'Código (opcional)' },
        {
          name: 'marca',
          type: 'text',
          label: 'Marca (opcional)',
          admin: { description: 'Solo si TRES D la confirmó, ej.: Faplac.' },
        },
        {
          name: 'linea',
          type: 'relationship',
          relationTo: 'lineasMaterial',
          label: 'Línea',
          admin: { description: 'Sección de /materiales donde aparece. Sin línea, no se muestra.' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'familia',
          type: 'relationship',
          relationTo: 'categoriasMaterial',
          label: 'Familia',
          required: true,
        },
        {
          name: 'tono',
          type: 'select',
          label: 'Tono',
          required: true,
          options: [...TONOS],
        },
        { name: 'acabado', type: 'relationship', relationTo: 'acabadosMaterial', label: 'Acabado' },
      ],
    },
    {
      name: 'imagenTextura',
      type: 'upload',
      relationTo: 'media',
      label: 'Textura (imagen cuadrada)',
      admin: {
        description:
          'Cuadrada, ≥ 1200 × 1200 px, luz difusa y frontal. Sin textura se muestra "Imagen próximamente".',
      },
    },
    {
      name: 'imagenAmbiente',
      type: 'upload',
      relationTo: 'media',
      label: 'Imagen de ambiente (opcional)',
    },
    {
      name: 'descripcion',
      type: 'textarea',
      label: 'Carácter y uso',
      maxLength: 300,
      admin: {
        description:
          'Dos o tres oraciones: qué evoca y dónde funciona (R-02). Se lee sobre la textura, así que mejor corto.',
      },
    },
    {
      name: 'estilos',
      type: 'text',
      hasMany: true,
      maxRows: 6,
      label: 'Estilos recomendados',
      admin: { description: 'Ej.: Nórdico, Minimalista. Aparecen en la ficha.' },
    },
    {
      name: 'combinaciones',
      type: 'relationship',
      relationTo: 'materiales',
      hasMany: true,
      maxRows: 6,
      label: 'Combina con (opcional)',
      filterOptions: ({ id }) => (id ? { id: { not_equals: id } } : true),
      admin: {
        description: 'Placas que quedan bien con esta. Aparecen en la ficha, en este orden.',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'colorReferencia',
          type: 'text',
          label: 'Color de referencia',
          admin: {
            description: 'Color aproximado en formato #RRGGBB. Se usa mientras carga la imagen.',
          },
          validate: (v: string | null | undefined) =>
            !v || /^#[0-9a-fA-F]{6}$/.test(v) || 'Formato #RRGGBB, ej.: #C8B79E.',
        },
        {
          name: 'formato',
          type: 'text',
          label: 'Formato',
          admin: { description: 'Ej.: 1830 × 2600 mm.' },
        },
      ],
    },
    {
      name: 'espesores',
      type: 'array',
      label: 'Espesores (mm)',
      fields: [{ name: 'mm', type: 'number', label: 'mm', required: true, min: 1, max: 100 }],
    },
    {
      type: 'row',
      fields: [
        { name: 'disponible', type: 'checkbox', label: 'Disponible', defaultValue: true },
        {
          name: 'resistenteHumedad',
          type: 'checkbox',
          label: 'También en RH',
          defaultValue: false,
          admin: { description: 'Se fabrica también en tablero resistente a la humedad.' },
        },
        {
          name: 'destacado',
          type: 'checkbox',
          label: 'Destacada',
          defaultValue: false,
          admin: { description: 'Aparece en el adelanto de materiales del home.' },
        },
      ],
    },
    { name: 'notas', type: 'textarea', label: 'Notas internas' },
    esPlaceholder,
  ],
}
