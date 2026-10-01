import { networkInterfaces } from 'node:os'

/**
 * Orígenes desde los que el panel acepta la sesión: la lista CSRF de Payload, que compara el
 * `Origin` de cada pedido carácter por carácter (y le suma `serverURL`). Un origen que no está en la
 * lista no lee la cookie de sesión y los guardados de /admin responden 403.
 *
 * - Producción: solo el dominio del sitio (NEXT_PUBLIC_SITE_URL).
 * - Desarrollo: además localhost y las IP de la red de esta máquina, para usar /admin desde el
 *   celular u otra computadora (`http://192.168.x.x:3000`) o por un túnel cuya URL esté en
 *   NEXT_PUBLIC_SITE_URL, sin tocar la configuración.
 */
export function origenesDelPanel(
  sitio: string,
  produccion = process.env.NODE_ENV === 'production',
): string[] {
  const origenes = new Set([new URL(sitio).origin])
  if (!produccion) {
    const puerto = process.env.PORT || '3000'
    origenes.add(`http://localhost:${puerto}`)
    for (const red of Object.values(networkInterfaces()).flat()) {
      if (red?.family === 'IPv4' && !red.internal) origenes.add(`http://${red.address}:${puerto}`)
    }
  }
  return [...origenes]
}
