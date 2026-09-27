import type { GlobalConfig } from 'payload'

import { anyone, isEditorOrAdmin } from '@/access'
import { cta, link } from '@/fields'
import { revalidarGlobal } from '@/hooks/revalidate'

// Footer (docs/06 §12).
export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Footer',
  admin: { group: 'Configuración' },
  access: { read: anyone, update: isEditorOrAdmin },
  hooks: { afterChange: [revalidarGlobal({ tags: ['footer'], layout: true })] },
  fields: [
    {
      name: 'frase',
      type: 'text',
      label: 'Frase del bloque superior',
      maxLength: 80,
      admin: { description: 'Ej.: "¿Tenés un proyecto? Contanos qué necesitás."' },
    },
    cta('cta', 'Botón'),
    { name: 'textoMarca', type: 'textarea', label: 'Texto junto al logo', maxLength: 160 },
    {
      name: 'columnas',
      type: 'array',
      label: 'Columnas de links',
      maxRows: 3,
      fields: [
        { name: 'titulo', type: 'text', label: 'Título', required: true, maxLength: 30 },
        {
          name: 'links',
          type: 'array',
          label: 'Links',
          fields: [
            { name: 'label', type: 'text', label: 'Texto', required: true },
            link('link', 'Destino'),
          ],
        },
      ],
    },
    {
      name: 'linksLegales',
      type: 'array',
      label: 'Links legales',
      fields: [
        { name: 'label', type: 'text', label: 'Texto', required: true },
        link('link', 'Destino'),
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'mostrarDatosContacto',
          type: 'checkbox',
          label: 'Mostrar datos de contacto',
          defaultValue: true,
          admin: { description: 'Salen del global Contacto.' },
        },
        {
          name: 'tituloContacto',
          type: 'text',
          label: 'Título de la columna de contacto',
          defaultValue: 'Contacto',
          maxLength: 30,
        },
      ],
    },
  ],
}
