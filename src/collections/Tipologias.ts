import type { CollectionConfig } from 'payload'

import { isEditorOrAdmin, publishedOrLoggedIn } from '@/access'
import { bloquesGenericos } from '@/blocks'
import { cta, esPlaceholder, slug } from '@/fields'
import { redirigirSlugAnterior } from '@/hooks/redirigirSlug'
import { revalidarColeccion } from '@/hooks/revalidate'

const revalidacion = revalidarColeccion((doc) => ({
  tags: ['tipologias'],
  paths: ['/', '/muebles-a-medida', ...(doc?.slug ? [`/muebles-a-medida/${doc.slug}`] : [])],
}))

// "Qué fabricamos": 7 tipologías con página propia (docs/05 §3, D-020).
export const Tipologias: CollectionConfig = {
  slug: 'tipologias',
  labels: { singular: 'Tipología', plural: 'Tipologías' },
  orderable: true,
  admin: {
    group: 'Contenido',
    useAsTitle: 'nombre',
    defaultColumns: ['nombre', 'slug', '_status', 'esPlaceholder'],
    description:
      'Cada tipología tiene su página en /muebles-a-medida/<slug>. Arrastrá para ordenar.',
  },
  access: {
    read: publishedOrLoggedIn,
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isEditorOrAdmin,
  },
  versions: { drafts: true, maxPerDoc: 20 },
  hooks: {
    afterChange: [
      revalidacion.afterChange,
      redirigirSlugAnterior('tipologias', '/muebles-a-medida'),
    ],
    afterDelete: [revalidacion.afterDelete],
  },
  fields: [
    {
      name: 'nombre',
      type: 'text',
      label: 'Nombre',
      required: true,
      maxLength: 40,
      admin: { description: 'Ej.: Cocinas, Baños y vanitorys.' },
    },
    slug('nombre'),
    {
      name: 'titular',
      type: 'text',
      label: 'Titular (H1)',
      maxLength: 60,
      admin: { description: 'Con la búsqueda natural de la página, ej.: "Cocinas a medida".' },
    },
    {
      name: 'resumen',
      type: 'textarea',
      label: 'Resumen',
      maxLength: 160,
      admin: { description: 'Aparece debajo del titular y en las tarjetas.' },
    },
    {
      name: 'imagenPortada',
      type: 'upload',
      relationTo: 'media',
      label: 'Imagen de portada',
      required: true,
    },
    {
      name: 'galeria',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      minRows: 3,
      maxRows: 12,
      label: 'Galería (3 a 12)',
      admin: { description: 'Ambiente + detalle de interiores, herrajes y cantos (R-11).' },
    },
    { name: 'contenido', type: 'blocks', label: 'Contenido adicional', blocks: bloquesGenericos },
    {
      name: 'materialesSugeridos',
      type: 'relationship',
      relationTo: 'materiales',
      hasMany: true,
      maxRows: 8,
      label: 'Materiales sugeridos',
    },
    {
      name: 'proyectosRelacionados',
      type: 'relationship',
      relationTo: 'proyectos',
      hasMany: true,
      maxRows: 6,
      label: 'Proyectos relacionados',
    },
    {
      name: 'tipologiasAfines',
      type: 'relationship',
      relationTo: 'tipologias',
      hasMany: true,
      maxRows: 2,
      label: 'Tipologías afines (2)',
      admin: { description: 'Links al pie de la página (docs/06 §1.5).' },
    },
    {
      name: 'preguntasFrecuentes',
      type: 'array',
      label: 'Preguntas frecuentes',
      admin: { description: 'Solo preguntas y respuestas reales.' },
      fields: [
        { name: 'pregunta', type: 'text', label: 'Pregunta', required: true },
        { name: 'respuesta', type: 'textarea', label: 'Respuesta', required: true },
      ],
    },
    cta('cta', 'Botón de presupuesto'),
    {
      name: 'mensajeWhatsApp',
      type: 'textarea',
      label: 'Mensaje precargado de WhatsApp',
      admin: { description: 'Si queda vacío, se usa el mensaje de tipología del global Contacto.' },
    },
    esPlaceholder,
  ],
}
