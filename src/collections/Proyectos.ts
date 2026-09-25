import type { CollectionConfig } from 'payload'

import { isEditorOrAdmin, publishedOrLoggedIn } from '@/access'
import { bloquesGenericos } from '@/blocks'
import { esPlaceholder, slug } from '@/fields'
import { redirigirSlugAnterior } from '@/hooks/redirigirSlug'
import { revalidarColeccion } from '@/hooks/revalidate'

const revalidacion = revalidarColeccion((doc) => ({
  tags: ['proyectos'],
  paths: ['/', '/proyectos', '/constructoras', ...(doc?.slug ? [`/proyectos/${doc.slug}`] : [])],
}))

// Proyectos y casos de estudio (docs/05 §3, docs/06 §7).
export const Proyectos: CollectionConfig = {
  slug: 'proyectos',
  labels: { singular: 'Proyecto', plural: 'Proyectos' },
  orderable: true,
  admin: {
    group: 'Contenido',
    useAsTitle: 'titulo',
    defaultColumns: ['titulo', 'tipo', 'unidades', 'destacado', '_status', 'esPlaceholder'],
  },
  access: {
    read: publishedOrLoggedIn,
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isEditorOrAdmin,
  },
  versions: { drafts: true, maxPerDoc: 20 },
  hooks: {
    afterChange: [revalidacion.afterChange, redirigirSlugAnterior('proyectos', '/proyectos')],
    afterDelete: [revalidacion.afterDelete],
  },
  fields: [
    { name: 'titulo', type: 'text', label: 'Título', required: true, maxLength: 80 },
    slug('titulo'),
    {
      type: 'row',
      fields: [
        {
          name: 'tipo',
          type: 'select',
          label: 'Tipo de proyecto',
          required: true,
          options: [
            { label: 'Vivienda', value: 'vivienda' },
            { label: 'Múltiples unidades', value: 'multi-unidad' },
            { label: 'Oficina', value: 'oficina' },
            { label: 'Comercial', value: 'comercial' },
          ],
        },
        { name: 'unidades', type: 'number', label: 'Unidades', min: 1 },
        { name: 'anio', type: 'number', label: 'Año', min: 2000, max: 2100 },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'ubicacion',
          type: 'text',
          label: 'Ubicación',
          admin: { description: 'Localidad. Nunca una ubicación inventada.' },
        },
        {
          name: 'alcance',
          type: 'text',
          label: 'Alcance',
          maxLength: 80,
          admin: { description: 'Ej.: "Cocinas, vanitorys y placares".' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'cliente',
          type: 'text',
          label: 'Cliente (opcional)',
          admin: { description: 'Solo se muestra si el cliente autorizó que se lo nombre.' },
        },
        {
          name: 'clienteAutorizado',
          type: 'checkbox',
          label: 'El cliente autorizó que se lo nombre',
          defaultValue: false,
        },
      ],
    },
    {
      name: 'esConceptual',
      type: 'checkbox',
      label: 'Imágenes ilustrativas (demostración conceptual)',
      defaultValue: false,
      admin: {
        description:
          'Marcar mientras las imágenes no sean fotos reales de esta obra: el sitio muestra el aviso "Imágenes ilustrativas. Fotos del proyecto próximamente." (docs/11 §4).',
      },
    },
    { name: 'resumen', type: 'textarea', label: 'Resumen', maxLength: 240 },
    { name: 'portada', type: 'upload', relationTo: 'media', label: 'Portada', required: true },
    {
      name: 'galeria',
      type: 'array',
      label: 'Galería por ambiente',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'imagen',
              type: 'upload',
              relationTo: 'media',
              label: 'Imagen',
              required: true,
            },
            {
              name: 'ambiente',
              type: 'select',
              label: 'Ambiente',
              options: [
                { label: 'Cocina', value: 'cocina' },
                { label: 'Living', value: 'living' },
                { label: 'Dormitorio', value: 'dormitorio' },
                { label: 'Placard', value: 'placard' },
                { label: 'Baño', value: 'bano' },
                { label: 'Oficina', value: 'oficina' },
                { label: 'Detalle', value: 'detalle' },
                { label: 'Terminación', value: 'terminacion' },
                { label: 'Instalación', value: 'instalacion' },
                { label: 'Resultado', value: 'resultado' },
              ],
            },
          ],
        },
        { name: 'caption', type: 'text', label: 'Epígrafe' },
      ],
    },
    {
      name: 'video',
      type: 'group',
      label: 'Video (opcional)',
      fields: [
        {
          name: 'url',
          type: 'text',
          label: 'URL del video',
          admin: { description: 'Del proveedor de video (D-004), nunca un MP4 pesado.' },
        },
        { name: 'poster', type: 'upload', relationTo: 'media', label: 'Imagen de portada' },
      ],
    },
    { name: 'contenido', type: 'blocks', label: 'Relato del proyecto', blocks: bloquesGenericos },
    {
      name: 'tipologias',
      type: 'relationship',
      relationTo: 'tipologias',
      hasMany: true,
      label: 'Tipologías',
      admin: { position: 'sidebar' },
    },
    {
      name: 'materiales',
      type: 'relationship',
      relationTo: 'materiales',
      hasMany: true,
      label: 'Materiales usados',
      admin: { position: 'sidebar' },
    },
    {
      name: 'destacado',
      type: 'checkbox',
      label: 'Destacado',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    esPlaceholder,
  ],
}
