import type { Access, CollectionConfig } from 'payload'

import { isEditorOrAdmin } from '@/access'
import { revalidarColeccion } from '@/hooks/revalidate'

const revalidacion = revalidarColeccion(() => ({ tags: ['testimonios'], paths: ['/'] }))

/** El público solo ve testimonios autorizados. Nunca se crean de ejemplo (docs/05 §3, PH-017). */
const soloAutorizados: Access = ({ req }) => (req.user ? true : { autorizado: { equals: true } })

export const Testimonios: CollectionConfig = {
  slug: 'testimonios',
  labels: { singular: 'Testimonio', plural: 'Testimonios' },
  admin: {
    group: 'Contenido',
    useAsTitle: 'autor',
    defaultColumns: ['autor', 'rolEmpresa', 'autorizado', 'updatedAt'],
    description:
      'Solo testimonios reales. Si no hay ninguno autorizado, la sección no aparece en el sitio.',
  },
  access: {
    read: soloAutorizados,
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isEditorOrAdmin,
  },
  hooks: { afterChange: [revalidacion.afterChange], afterDelete: [revalidacion.afterDelete] },
  fields: [
    { name: 'texto', type: 'textarea', label: 'Testimonio', required: true, maxLength: 400 },
    {
      type: 'row',
      fields: [
        { name: 'autor', type: 'text', label: 'Nombre', required: true },
        { name: 'rolEmpresa', type: 'text', label: 'Rol / empresa' },
      ],
    },
    {
      name: 'proyecto',
      type: 'relationship',
      relationTo: 'proyectos',
      label: 'Proyecto (opcional)',
    },
    {
      name: 'autorizado',
      type: 'checkbox',
      label: 'La persona autorizó publicarlo',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Sin esta marca, el testimonio no se publica.' },
    },
  ],
}
