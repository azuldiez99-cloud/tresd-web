/**
 * Límite de envíos por conexión (docs/05 §6: 5 cada 10 minutos). En memoria del proceso: alcanza
 * para frenar a un bot insistente en un servidor; si el sitio corre en varias instancias, cada una
 * cuenta por su lado (anotado para el Paso 4.7).
 */
const VENTANA_MS = 10 * 60 * 1000
const MAXIMO = 5

const envios = new Map<string, number[]>()

/** true si esta conexión todavía puede enviar; registra el intento. */
export function registrarEnvio(clave: string, ahora = Date.now()): boolean {
  const recientes = (envios.get(clave) ?? []).filter((t) => ahora - t < VENTANA_MS)
  if (recientes.length >= MAXIMO) {
    envios.set(clave, recientes)
    return false
  }
  recientes.push(ahora)
  envios.set(clave, recientes)
  return true
}

/** Solo para pruebas. */
export function reiniciarLimite() {
  envios.clear()
}
