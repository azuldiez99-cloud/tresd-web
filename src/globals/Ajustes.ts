import type { GlobalConfig } from 'payload'

import { anyone, isAdminField, isEditorOrAdmin } from '@/access'
import { revalidarGlobal } from '@/hooks/revalidate'

// Ajustes generales (docs/05 §4). La analítica solo la ve y edita un administrador.
export const Ajustes: GlobalConfig = {
  slug: 'ajustes',
  label: 'Ajustes',
  admin: { group: 'Configuración' },
  access: { read: anyone, update: isEditorOrAdmin },
  hooks: { afterChange: [revalidarGlobal({ tags: ['ajustes'], layout: true })] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'General',
          fields: [
            {
              name: 'nombreSitio',
              type: 'text',
              label: 'Nombre del sitio',
              defaultValue: 'TRES D Amoblamientos',
            },
            {
              name: 'marca',
              type: 'group',
              label: 'Logo',
              admin: {
                description:
                  'Wordmark horizontal, idealmente SVG, con fondo transparente. Sin logo, se muestra el nombre del sitio en texto.',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'logo',
                      type: 'upload',
                      relationTo: 'media',
                      label: 'Sobre fondos claros',
                    },
                    {
                      name: 'logoSobreOscuro',
                      type: 'upload',
                      relationTo: 'media',
                      label: 'Sobre fondos oscuros y fotos',
                    },
                  ],
                },
              ],
            },
            {
              name: 'seoPorDefecto',
              type: 'group',
              label: 'SEO por defecto',
              fields: [
                {
                  name: 'plantillaTitulo',
                  type: 'text',
                  label: 'Plantilla de título',
                  defaultValue: '%s · TRES D Amoblamientos',
                  admin: {
                    description: '%s se reemplaza por el título de cada página (docs/08 §2).',
                  },
                },
                {
                  name: 'descripcion',
                  type: 'textarea',
                  label: 'Descripción por defecto',
                  maxLength: 160,
                },
                {
                  name: 'imagenOG',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Imagen para compartir (1200 × 630)',
                },
              ],
            },
          ],
        },
        {
          label: 'Funciones',
          fields: [
            {
              name: 'flags',
              type: 'group',
              label: false,
              fields: [
                {
                  name: 'mostrarProductos',
                  type: 'checkbox',
                  label: 'Mostrar productos / tienda',
                  defaultValue: false,
                  admin: { description: 'Fase 5 (D-008). Dejar apagado en la v1.' },
                },
                {
                  name: 'mostrarTestimonios',
                  type: 'checkbox',
                  label: 'Mostrar testimonios',
                  defaultValue: false,
                  admin: { description: 'Solo se muestran los testimonios autorizados.' },
                },
                {
                  name: 'mostrarAvisosPlaceholder',
                  type: 'checkbox',
                  label: 'Mostrar avisos de contenido de ejemplo',
                  defaultValue: true,
                  admin: {
                    description:
                      'Marca en pantalla los datos e imágenes de ejemplo. En producción se apaga (docs/11 §5).',
                  },
                },
              ],
            },
            {
              name: 'avisoImagenesIlustrativas',
              type: 'text',
              label: 'Aviso de imágenes ilustrativas',
              defaultValue: 'Imágenes ilustrativas. Fotos del proyecto próximamente.',
              maxLength: 90,
              admin: {
                description:
                  'Se muestra siempre en los proyectos marcados como "Imágenes ilustrativas" (docs/11 §4), también en producción.',
              },
            },
          ],
        },
        {
          label: 'Formularios',
          fields: [
            {
              name: 'textosFormulario',
              type: 'group',
              label: false,
              fields: [
                {
                  name: 'exito',
                  type: 'textarea',
                  label: 'Mensaje de éxito',
                  defaultValue: 'Recibimos tu consulta, {nombre}.',
                  admin: { description: '{nombre} se reemplaza por el nombre de la persona.' },
                },
                {
                  name: 'queSigue',
                  type: 'textarea',
                  label: 'Qué pasa ahora',
                  admin: { description: 'Próximos pasos y plazo de respuesta (PH-023).' },
                },
                {
                  name: 'error',
                  type: 'textarea',
                  label: 'Mensaje de error del servidor',
                  defaultValue:
                    'No pudimos enviar tu consulta. Probá de nuevo o escribinos por WhatsApp: no perdiste lo que escribiste.',
                },
                {
                  name: 'enviarAcuse',
                  type: 'checkbox',
                  label: 'Enviar email de acuse al cliente',
                  defaultValue: false,
                },
                {
                  name: 'textoAcuse',
                  type: 'textarea',
                  label: 'Texto del acuse',
                  admin: { condition: (_, s) => Boolean(s?.enviarAcuse) },
                },
              ],
            },
          ],
        },
        {
          label: 'Analítica',
          fields: [
            {
              name: 'analytics',
              type: 'group',
              label: false,
              access: { read: isAdminField, update: isAdminField },
              fields: [
                {
                  name: 'gaId',
                  type: 'text',
                  label: 'ID de Google Analytics (opcional)',
                  admin: { description: 'Se usa solo con consentimiento de cookies (docs/08 §7).' },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
