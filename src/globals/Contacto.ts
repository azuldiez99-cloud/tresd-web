import type { GlobalConfig } from 'payload'

import { anyone, isEditorOrAdmin } from '@/access'
import { datoContacto } from '@/fields'
import { revalidarGlobal } from '@/hooks/revalidate'
import { PROVINCIAS } from '@/lib/contacto'

// Datos de contacto: fuente única para header, footer, /contacto, WhatsApp y schema (docs/05 §4, docs/08 §5).
export const Contacto: GlobalConfig = {
  slug: 'contacto',
  label: 'Contacto',
  admin: {
    group: 'Configuración',
    description:
      'Cada dato tiene la marca "Confirmado": solo los confirmados se publican para Google. Registro de pendientes en docs/PLACEHOLDERS.md.',
  },
  access: { read: anyone, update: isEditorOrAdmin },
  hooks: { afterChange: [revalidarGlobal({ tags: ['contacto'], layout: true })] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Datos',
          fields: [
            datoContacto('telefono', 'Teléfono', {
              descripcion: 'Como se muestra, ej.: 299 595-8060.',
            }),
            datoContacto('whatsapp', 'WhatsApp', {
              descripcion: 'Solo números, con código de país y sin +, ej.: 5492995958060.',
            }),
            datoContacto('email', 'Email', { tipo: 'email' }),
            datoContacto('direccion', 'Dirección del taller', {
              descripcion:
                'Si no atienden al público, dejala sin confirmar: se muestra solo la localidad.',
            }),
            datoContacto('localidad', 'Localidad'),
            datoContacto('provincia', 'Provincia'),
            datoContacto('codigoPostal', 'Código postal'),
            datoContacto('horarios', 'Horarios de atención', { tipo: 'textarea' }),
            {
              name: 'coordenadas',
              type: 'group',
              label: 'Coordenadas del taller',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'lat', type: 'number', label: 'Latitud' },
                    { name: 'lng', type: 'number', label: 'Longitud' },
                    {
                      name: 'confirmado',
                      type: 'checkbox',
                      label: 'Confirmado',
                      defaultValue: false,
                    },
                  ],
                },
              ],
            },
            datoContacto('mapsUrl', 'Link de Google Maps'),
            {
              name: 'mapaImagen',
              type: 'upload',
              relationTo: 'media',
              label: 'Mapa estático (opcional)',
              admin: {
                description:
                  'Captura liviana de la ubicación (sin iframe, docs/06 §4.11). Se muestra en la sección Contacto solo si el link de Google Maps también se publica, y al tocarla abre Maps.',
              },
            },
            datoContacto('googleBusinessUrl', 'Perfil de Google Business'),
          ],
        },
        {
          label: 'Zona y redes',
          fields: [
            {
              name: 'zonaResumen',
              type: 'text',
              label: 'Zona (frase corta)',
              admin: {
                description: 'Para la bajada del hero y el footer, ej.: "Neuquén y Río Negro".',
              },
            },
            {
              name: 'zonaTrabajo',
              type: 'array',
              label: 'Localidades donde trabajan',
              admin: { description: 'Lista completa para /contacto y para Google (areaServed).' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'localidad', type: 'text', label: 'Localidad', required: true },
                    {
                      name: 'provincia',
                      type: 'select',
                      label: 'Provincia',
                      required: true,
                      options: [...PROVINCIAS],
                    },
                  ],
                },
              ],
            },
            {
              name: 'redes',
              type: 'array',
              label: 'Redes sociales',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'red',
                      type: 'select',
                      label: 'Red',
                      required: true,
                      options: [
                        { label: 'Instagram', value: 'instagram' },
                        { label: 'Facebook', value: 'facebook' },
                        { label: 'LinkedIn', value: 'linkedin' },
                        { label: 'YouTube', value: 'youtube' },
                        { label: 'TikTok', value: 'tiktok' },
                      ],
                    },
                    { name: 'url', type: 'text', label: 'URL', required: true },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Mensajes de WhatsApp',
          description:
            'Texto precargado al abrir WhatsApp desde cada lugar del sitio (docs/09 §3).',
          fields: [
            {
              name: 'mensajesWhatsApp',
              type: 'group',
              label: false,
              fields: [
                {
                  name: 'general',
                  type: 'textarea',
                  label: 'General',
                  defaultValue: 'Hola TRES D, quiero consultar por un proyecto de mobiliario.',
                },
                {
                  name: 'tipologia',
                  type: 'textarea',
                  label: 'Desde una tipología',
                  defaultValue: 'Hola TRES D, quiero consultar por {tipologia} a medida.',
                  admin: { description: '{tipologia} se reemplaza por el nombre, ej.: cocinas.' },
                },
                {
                  name: 'material',
                  type: 'textarea',
                  label: 'Desde una placa',
                  defaultValue: 'Hola, quiero consultar por la placa {nombre} – Línea {linea}',
                  admin: {
                    description:
                      '{nombre} se reemplaza por el nombre de la placa y {linea} por su línea.',
                  },
                },
                {
                  name: 'obra',
                  type: 'textarea',
                  label: 'Obra (constructoras)',
                  defaultValue: 'Hola TRES D, quiero cotizar mobiliario para una obra.',
                },
                {
                  name: 'taller',
                  type: 'textarea',
                  label: 'Servicio de taller',
                  defaultValue: 'Hola TRES D, quiero consultar por el servicio de taller.',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
