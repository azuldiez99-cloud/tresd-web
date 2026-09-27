import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminField, isAdminOrSelf } from '@/access'

// Usuarios del panel (docs/05 §2). El slug queda en `users` (convención de Payload; ya hay un admin creado).
export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Usuario', plural: 'Usuarios' },
  auth: true,
  admin: {
    group: 'Configuración',
    useAsTitle: 'email',
    defaultColumns: ['email', 'nombre', 'rol'],
  },
  access: {
    read: isAdminOrSelf,
    create: isAdmin,
    update: isAdminOrSelf,
    delete: isAdmin,
    admin: ({ req }) => Boolean(req.user),
  },
  hooks: {
    // El primer usuario que se crea siempre es admin.
    beforeChange: [
      async ({ data, operation, req }) => {
        if (operation !== 'create') return data
        const { totalDocs } = await req.payload.count({ collection: 'users', overrideAccess: true })
        return totalDocs === 0 ? { ...data, rol: 'admin' } : data
      },
    ],
  },
  fields: [
    { name: 'nombre', type: 'text', label: 'Nombre' },
    {
      name: 'rol',
      type: 'select',
      label: 'Rol',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'Administrador', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
      access: { update: isAdminField },
      admin: {
        position: 'sidebar',
        description:
          'Editor: carga y publica contenido, catálogo y media, y gestiona consultas. Administrador: además usuarios y ajustes técnicos.',
      },
    },
  ],
}
