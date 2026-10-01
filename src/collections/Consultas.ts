import type { CollectionConfig } from 'payload'

import { isAdmin, isEditorOrAdmin } from '@/access'
import { notificarConsulta } from '@/hooks/notificarConsulta'
import { ETAPAS_OBRA } from '@/lib/forms/obra'
import { ENTREGAS_TALLER } from '@/lib/forms/opciones'

// Consultas de los formularios (docs/05 §3 y §6). El sitio las crea desde un server action con
// overrideAccess (Paso 3.6): la API pública no puede crear ni leer consultas.
export const Consultas: CollectionConfig = {
  slug: 'consultas',
  labels: { singular: 'Consulta', plural: 'Consultas' },
  admin: {
    group: 'Consultas',
    useAsTitle: 'nombre',
    defaultColumns: ['nombre', 'tipo', 'localidad', 'estado', 'createdAt'],
    listSearchableFields: ['nombre', 'email', 'telefono', 'localidad'],
    description:
      'Pedidos de presupuesto y consultas del sitio. Cambiá el estado a medida que avanzan.',
  },
  access: {
    read: isEditorOrAdmin,
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isAdmin,
  },
  defaultSort: '-createdAt',
  // Notificación a TRES D y acuse opcional al cliente (docs/05 §6).
  hooks: { afterChange: [notificarConsulta] },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'tipo',
          type: 'select',
          label: 'Tipo',
          required: true,
          defaultValue: 'particular',
          options: [
            { label: 'Particular', value: 'particular' },
            { label: 'Profesional / estudio', value: 'profesional' },
            { label: 'Obra (constructora)', value: 'obra' },
            { label: 'Servicio de taller', value: 'taller' },
            { label: 'Otra consulta', value: 'otra' },
          ],
        },
        {
          name: 'estado',
          type: 'select',
          label: 'Estado',
          required: true,
          defaultValue: 'nueva',
          options: [
            { label: 'Nueva', value: 'nueva' },
            { label: 'En curso', value: 'en-curso' },
            { label: 'Presupuestada', value: 'presupuestada' },
            { label: 'Cerrada', value: 'cerrada' },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'nombre', type: 'text', label: 'Nombre', required: true },
        { name: 'empresa', type: 'text', label: 'Empresa y cargo' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'telefono', type: 'text', label: 'Teléfono / WhatsApp' },
        { name: 'email', type: 'email', label: 'Email' },
        { name: 'localidad', type: 'text', label: 'Localidad' },
      ],
    },
    {
      name: 'tipologias',
      type: 'relationship',
      relationTo: 'tipologias',
      hasMany: true,
      label: 'Qué necesita',
      admin: { condition: (data) => data?.tipo !== 'taller' },
    },
    {
      name: 'otroMueble',
      type: 'checkbox',
      label: 'Pidió otro mueble (no está en la lista)',
      defaultValue: false,
      admin: { condition: (data) => data?.tipo !== 'obra' && data?.tipo !== 'taller' },
    },
    { name: 'mensaje', type: 'textarea', label: 'Mensaje' },
    {
      name: 'obra',
      type: 'group',
      label: 'Datos de obra',
      admin: { condition: (data) => data?.tipo === 'obra' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'unidades', type: 'number', label: 'Cantidad de unidades', min: 1 },
            {
              name: 'etapa',
              type: 'select',
              label: 'Etapa de la obra',
              options: [...ETAPAS_OBRA],
            },
            { name: 'plazoEstimado', type: 'text', label: 'Fecha estimada de instalación' },
          ],
        },
        { name: 'tipologiasPorUnidad', type: 'text', label: 'Tipologías por unidad' },
      ],
    },
    {
      // Servicio de taller (Paso 5.7, D-050): corte, pegado de canto, CNC y perforado de un despiece.
      name: 'taller',
      type: 'group',
      label: 'Pedido de taller',
      admin: { condition: (data) => data?.tipo === 'taller' },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'placas',
              type: 'relationship',
              relationTo: 'materiales',
              hasMany: true,
              label: 'Placas',
            },
            {
              name: 'cantidadPlacas',
              type: 'number',
              label: 'Cantidad estimada de placas',
              min: 1,
            },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'pegadoDeCanto', type: 'checkbox', label: 'Con pegado de canto' },
            { name: 'perforado', type: 'checkbox', label: 'Con perforado' },
            { name: 'mecanizado', type: 'checkbox', label: 'Con mecanizado CNC' },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'entrega',
              type: 'select',
              label: 'Retiro o envío',
              options: [...ENTREGAS_TALLER],
            },
            { name: 'plazo', type: 'text', label: 'Para cuándo lo necesita' },
          ],
        },
      ],
    },
    {
      name: 'adjuntos',
      type: 'relationship',
      relationTo: 'adjuntosConsultas',
      hasMany: true,
      label: 'Adjuntos (planos, fotos o despiece)',
    },
    {
      name: 'notasInternas',
      type: 'textarea',
      label: 'Notas internas',
      admin: { description: 'Solo las ve el equipo de TRES D.' },
    },
    {
      name: 'origen',
      type: 'text',
      label: 'Página de origen',
      admin: { position: 'sidebar', readOnly: true },
    },
    {
      name: 'utm',
      type: 'group',
      label: 'Campaña (UTM)',
      admin: { position: 'sidebar', readOnly: true },
      fields: [
        { name: 'source', type: 'text', label: 'Fuente' },
        { name: 'medium', type: 'text', label: 'Medio' },
        { name: 'campaign', type: 'text', label: 'Campaña' },
        { name: 'term', type: 'text', label: 'Término' },
        { name: 'content', type: 'text', label: 'Contenido' },
      ],
    },
    {
      name: 'consentimiento',
      type: 'group',
      label: 'Consentimiento',
      admin: { position: 'sidebar', readOnly: true },
      fields: [
        { name: 'aceptado', type: 'checkbox', label: 'Aceptó la política de privacidad' },
        { name: 'fecha', type: 'date', label: 'Fecha' },
      ],
    },
  ],
}
