import type { CollectionConfig } from 'payload'

import { isEditorOrAdmin, publishedOrLoggedIn } from '@/access'
import { bloquesGuia } from '@/blocks/Guia/config'
import { esPlaceholder, slug } from '@/fields'
import { redirigirSlugAnterior } from '@/hooks/redirigirSlug'
import { revalidarColeccion } from '@/hooks/revalidate'

// Las páginas de tipología listan sus guías: el tag `guias` las revalida (consulta cacheada).
const revalidacion = revalidarColeccion((doc) => ({
  tags: ['guias'],
  paths: ['/guias', ...(doc?.slug ? [`/guias/${doc.slug}`] : [])],
}))

// Guías de contenido SEO de largo plazo (Paso 5.4, D-043): /guias/<slug>.
export const Guias: CollectionConfig = {
  slug: 'guias',
  labels: { singular: 'Guía', plural: 'Guías' },
  orderable: true,
  admin: {
    group: 'Contenido',
    useAsTitle: 'titulo',
    defaultColumns: ['titulo', 'slug', '_status', 'esPlaceholder', 'updatedAt'],
    description:
      'Artículos que responden dudas reales antes de encargar un mueble. Cada guía tiene su página en /guias/<slug>. Arrastrá para ordenar.',
  },
  access: {
    read: publishedOrLoggedIn,
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isEditorOrAdmin,
  },
  versions: { drafts: true, maxPerDoc: 20 },
  hooks: {
    afterChange: [revalidacion.afterChange, redirigirSlugAnterior('guias', '/guias')],
    afterDelete: [revalidacion.afterDelete],
  },
  fields: [
    {
      name: 'titulo',
      type: 'text',
      label: 'Título (H1)',
      required: true,
      maxLength: 70,
      admin: { description: 'La pregunta o el tema, como lo buscaría alguien: "Cómo elegir…".' },
    },
    slug('titulo'),
    {
      name: 'resumen',
      type: 'textarea',
      label: 'Resumen',
      required: true,
      maxLength: 200,
      admin: {
        description: 'Qué va a saber quien la lea. Aparece debajo del título y en el listado.',
      },
    },
    {
      name: 'portada',
      type: 'upload',
      relationTo: 'media',
      label: 'Imagen de portada (opcional)',
      admin: { description: 'Horizontal, 3:2 o más ancha.' },
    },
    {
      name: 'contenido',
      type: 'blocks',
      label: 'Contenido',
      required: true,
      minRows: 1,
      blocks: bloquesGuia,
    },
    {
      name: 'preguntasFrecuentes',
      type: 'array',
      label: 'Preguntas frecuentes (opcional)',
      admin: { description: 'Solo preguntas y respuestas reales.' },
      fields: [
        { name: 'pregunta', type: 'text', label: 'Pregunta', required: true },
        { name: 'respuesta', type: 'textarea', label: 'Respuesta', required: true },
      ],
    },
    {
      name: 'tipologiasRelacionadas',
      type: 'relationship',
      relationTo: 'tipologias',
      hasMany: true,
      maxRows: 3,
      label: 'Tipologías relacionadas (hasta 3)',
      admin: {
        description:
          'Se muestran al pie de la guía, y la guía aparece en la página de cada tipología.',
      },
    },
    {
      name: 'fechaRevision',
      type: 'date',
      label: 'Revisada el',
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayOnly', displayFormat: 'dd/MM/yyyy' },
        description:
          'Fecha en que TRES D revisó el contenido. Se muestra en la guía; vacía, no se muestra.',
      },
    },
    esPlaceholder,
  ],
}
