import type { CollectionConfig } from 'payload'

import { isEditorOrAdmin, publishedOrLoggedIn } from '@/access'
import { bloquesGenericos } from '@/blocks'
import { esPlaceholder, slug } from '@/fields'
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
    { name: 'layout', type: 'blocks', label: 'Secciones', blocks: bloquesGenericos },
    esPlaceholder,
  ],
}
