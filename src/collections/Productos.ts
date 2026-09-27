import type { CollectionConfig } from 'payload'

import { isEditorOrAdmin, publishedOrLoggedIn } from '@/access'
import { esPlaceholder, slug } from '@/fields'

// Productos estándar para la tienda (Fase 5, D-008). Modelada y oculta en el admin; sin rutas públicas.
export const Productos: CollectionConfig = {
  slug: 'productos',
  labels: { singular: 'Producto', plural: 'Productos' },
  admin: {
    group: 'Tienda (Fase 5)',
    useAsTitle: 'nombre',
    hidden: true,
  },
  access: {
    read: publishedOrLoggedIn,
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isEditorOrAdmin,
  },
  versions: { drafts: true, maxPerDoc: 10 },
  fields: [
    { name: 'nombre', type: 'text', label: 'Nombre', required: true },
    slug('nombre'),
    { name: 'descripcion', type: 'textarea', label: 'Descripción' },
    { name: 'imagenes', type: 'upload', relationTo: 'media', hasMany: true, label: 'Imágenes' },
    {
      name: 'medidas',
      type: 'group',
      label: 'Medidas (cm)',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'ancho', type: 'number', label: 'Ancho' },
            { name: 'alto', type: 'number', label: 'Alto' },
            { name: 'profundidad', type: 'number', label: 'Profundidad' },
          ],
        },
      ],
    },
    {
      name: 'materiales',
      type: 'relationship',
      relationTo: 'materiales',
      hasMany: true,
      label: 'Materiales',
    },
    { name: 'precio', type: 'number', label: 'Precio (ARS)', min: 0 },
    esPlaceholder,
  ],
}
