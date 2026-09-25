import { mediaDesdeCMS } from '@/lib/media'
import { getAjustes, getContacto } from '@/lib/queries/globales'

import type { DatosSitio } from './schemas'
import { urlDelSitio } from './sitio'

/** Datos de la empresa para los schemas, leídos de Ajustes y Contacto (fuente única, docs/08 §5). */
export async function datosDelSitio(): Promise<DatosSitio> {
  const [ajustes, contacto] = await Promise.all([getAjustes(), getContacto()])
  return {
    base: urlDelSitio(),
    nombre: ajustes.nombreSitio ?? '',
    descripcion: ajustes.seoPorDefecto?.descripcion,
    logo: mediaDesdeCMS(ajustes.marca?.logo),
    contacto,
  }
}
