import { APIError, type CollectionConfig } from 'payload'

import { isAdmin, isEditorOrAdmin } from '@/access'

const MAX_BYTES = 10 * 1024 * 1024

// Planos y fotos adjuntos a las consultas. Privados: nunca se sirven al público (docs/05 §3).
export const AdjuntosConsultas: CollectionConfig = {
  slug: 'adjuntosConsultas',
  labels: { singular: 'Adjunto de consulta', plural: 'Adjuntos de consultas' },
  admin: {
    group: 'Consultas',
    useAsTitle: 'filename',
    description: 'Archivos que envían las personas desde los formularios. Máx. 10 MB por archivo.',
  },
  access: {
    read: isEditorOrAdmin,
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isAdmin,
  },
  upload: {
    staticDir: 'adjuntos-consultas',
    mimeTypes: [
      'application/pdf',
      'image/jpeg',
      'image/png',
      'image/vnd.dwg',
      'application/acad',
      'application/x-dwg',
      'application/dwg',
    ],
  },
  hooks: {
    beforeValidate: [
      ({ req, data }) => {
        if (req.file && req.file.size > MAX_BYTES) {
          throw new APIError('El archivo supera los 10 MB.', 400)
        }
        return data
      },
    ],
  },
  fields: [],
}
