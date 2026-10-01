import { APIError, type CollectionConfig } from 'payload'

import { isAdmin, isEditorOrAdmin } from '@/access'

const MAX_BYTES = 10 * 1024 * 1024

// Planos, fotos y despieces adjuntos a las consultas. Privados: nunca se sirven al público (docs/05 §3).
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
      // Despieces (D-050). Payload reconoce el XLSX por su contenido; el XLS como contenedor OLE
      // (`x-cfb`); el CSV y el DXF, que son texto, por la extensión. Qué extensiones se aceptan lo
      // decide el formulario (ADJUNTOS en lib/forms/comun.ts).
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
      'application/x-cfb',
      'text/csv',
      'text/plain',
      'image/vnd.dxf',
      'application/dxf',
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
