import type { CollectionConfig } from 'payload'

import { isEditorOrAdmin, publishedOrLoggedIn } from '@/access'
import { bloquesPaginas } from '@/blocks'
import { cta, esPlaceholder, slug } from '@/fields'
import { redirigirSlugAnterior } from '@/hooks/redirigirSlug'
import { revalidarColeccion } from '@/hooks/revalidate'

const revalidacion = revalidarColeccion((doc) => ({
  tags: ['paginas'],
  paths: doc?.slug ? [`/${doc.slug}`] : [],
}))

// Páginas institucionales armadas con bloques: Nosotros, Fabricación, legales (docs/05 §3).
export const Paginas: CollectionConfig = {
  slug: 'paginas',
  labels: { singular: 'Página', plural: 'Páginas' },
  admin: {
    group: 'Contenido',
    useAsTitle: 'titulo',
    defaultColumns: ['titulo', 'slug', '_status', 'esPlaceholder', 'updatedAt'],
  },
  access: {
    read: publishedOrLoggedIn,
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isEditorOrAdmin,
  },
  versions: { drafts: true, maxPerDoc: 20 },
  hooks: {
    afterChange: [revalidacion.afterChange, redirigirSlugAnterior('paginas', '')],
    afterDelete: [revalidacion.afterDelete],
  },
  fields: [
    { name: 'titulo', type: 'text', label: 'Título', required: true },
    slug('titulo'),
    {
      name: 'bajada',
      type: 'textarea',
      label: 'Bajada',
      maxLength: 240,
      admin: { description: 'Una o dos frases debajo del título (H1) de la página.' },
    },
    {
      // D-050: el servicio de taller abre con "Enviá tu despiece" y WhatsApp.
      type: 'collapsible',
      label: 'Botones del encabezado (opcional)',
      admin: { initCollapsed: true },
      fields: [
        {
          ...cta('ctaEncabezado', 'Botón'),
          admin: { description: 'Debajo de la bajada. Sin texto, no se muestra.' },
        },
        {
          name: 'whatsappEncabezado',
          type: 'checkbox',
          label: 'Mostrar WhatsApp al lado del botón',
          defaultValue: false,
        },
      ],
    },
    { name: 'layout', type: 'blocks', label: 'Secciones', blocks: bloquesPaginas },
    esPlaceholder,
  ],
}
