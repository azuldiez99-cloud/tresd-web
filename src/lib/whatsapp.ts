/**
 * Link a WhatsApp con mensaje precargado (docs/09 §3). Número y plantillas salen del global Contacto.
 * Las plantillas usan marcadores `{nombre}` que se reemplazan con `datos`.
 */
export function buildWhatsAppUrl(
  numero: string,
  plantilla?: string | null,
  datos: Record<string, string> = {},
): string | null {
  const digitos = numero.replace(/\D/g, '')
  if (digitos.length < 8) return null
  const mensaje = (plantilla ?? '').replace(
    /\{(\w+)\}/g,
    (marca, clave: string) => datos[clave] ?? marca,
  )
  return mensaje.trim()
    ? `https://wa.me/${digitos}?text=${encodeURIComponent(mensaje.trim())}`
    : `https://wa.me/${digitos}`
}
