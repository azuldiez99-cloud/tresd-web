import { mostrarAvisos } from '@/lib/ajustes'
import { datosDeContacto } from '@/lib/contacto'
import { getAjustes, getContacto } from '@/lib/queries/globales'

import { WhatsAppFlotante } from './WhatsAppFlotante.client'

/** Botón flotante con el mensaje general. Sin número publicable, no se muestra. */
export async function WhatsApp() {
  const [contacto, ajustes] = await Promise.all([getContacto(), getAjustes()])
  const whatsapp = datosDeContacto(contacto, mostrarAvisos(ajustes)).whatsapp
  return whatsapp ? <WhatsAppFlotante href={whatsapp.href} /> : null
}
