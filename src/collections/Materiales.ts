import type { CollectionConfig } from 'payload'

import { anyone, isEditorOrAdmin } from '@/access'
import { esPlaceholder, slug } from '@/fields'
import { revalidarColeccion } from '@/hooks/revalidate'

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
          options: [
            { label: 'Claro', value: 'claro' },
            { label: 'Medio', value: 'medio' },
            { label: 'Oscuro', value: 'oscuro' },
          ],
        },
        { name: 'acabado', type: 'relationship', relationTo: 'acabadosMaterial', label: 'Acabado' },
      ],
    },
    {
      name: 'imagenTextura',
      type: 'upload',
      relationTo: 'media',
      label: 'Textura (imagen cuadrada)',
      required: true,
      admin: { description: 'Cuadrada, ≥ 1200 × 1200 px, luz difusa y frontal.' },
    },
    {
      name: 'imagenAmbiente',
      type: 'upload',
      relationTo: 'media',
      label: 'Imagen de ambiente (opcional)',
    },
    {
      name: 'descripcion',
      type: 'text',
      label: 'Carácter y uso',
      maxLength: 140,
      admin: {
        description:
          'Una línea: qué evoca y dónde funciona (R-02). Ej.: "Veta suave, ideal para cocinas claras".',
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
