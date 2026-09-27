import type { ContextoSeccion } from '@/components/sections/types'
import type { Ajuste, Contacto } from '@/payload-types'

import { mostrarAvisos } from './ajustes'
import { datosDeContacto } from './contacto'
import { UI } from './ui-strings'

/** Lo que toda sección necesita además de su bloque, resuelto una vez por página. */
export function contextoDeSecciones(ajustes: Ajuste, contacto: Contacto): ContextoSeccion {
  const avisos = mostrarAvisos(ajustes)
  const datos = datosDeContacto(contacto, avisos)
  return {
    mostrarAvisos: avisos,
    whatsapp: datos.whatsapp?.href ?? null,
    avisoIlustrativas: ajustes.avisoImagenesIlustrativas || UI.avisoImagenesIlustrativas,
    contacto: datos,
  }
}
