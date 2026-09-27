/**
 * Verificación de Cloudflare Turnstile (docs/05 §6, PH-041). Se activa sola cuando existe
 * TURNSTILE_SECRET_KEY; sin clave, los formularios quedan con honeypot + límite de envíos.
 *
 * - `valido`: Cloudflare confirmó el token.
 * - `rechazado`: Cloudflare dijo que no: no se guarda (un bot o un token vencido; la persona puede
 *   reintentar o ir a WhatsApp).
 * - `sin-verificar`: no hubo token (formulario enviado sin JavaScript) o Cloudflare no respondió.
 *   Se guarda igual, con una nota interna: perder un pedido real es peor que revisar uno dudoso.
 */
export type Verificacion = 'valido' | 'rechazado' | 'sin-verificar' | 'desactivado'

const URL_VERIFICAR = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

export async function verificarTurnstile(
  token: string,
  ip: string | null,
  secreto: string | undefined,
  pedir: typeof fetch = fetch,
): Promise<Verificacion> {
  if (!secreto) return 'desactivado'
  if (!token) return 'sin-verificar'
  try {
    const cuerpo = new URLSearchParams({ secret: secreto, response: token })
    if (ip) cuerpo.set('remoteip', ip)
    const r = await pedir(URL_VERIFICAR, {
      method: 'POST',
      body: cuerpo,
      signal: AbortSignal.timeout(5000),
    })
    const datos = (await r.json()) as { success?: boolean }
    return datos.success ? 'valido' : 'rechazado'
  } catch {
    return 'sin-verificar'
  }
}

/** Nota interna para la consulta según cómo terminó la verificación (null si no hace falta). */
export function notaDeVerificacion(v: Verificacion): string | null {
  return v === 'sin-verificar'
    ? 'Sin verificación anti-spam (enviada sin JavaScript o Cloudflare no respondió): revisar antes de responder.'
    : null
}
