import { useCallback, useSyncExternalStore } from 'react'

import { CONSULTA } from './preferencias'

/**
 * Valor de una media query que se actualiza si cambia (rotar el celular, cambiar la preferencia del
 * sistema). En el servidor y durante la hidratación vale `valorServidor`: lo que tenga que verse
 * distinto desde el primer render se resuelve en CSS, no con este hook.
 */
export function useMediaQuery(consulta: string, valorServidor = false): boolean {
  const suscribir = useCallback(
    (avisar: () => void) => {
      const lista = window.matchMedia(consulta)
      lista.addEventListener('change', avisar)
      return () => lista.removeEventListener('change', avisar)
    },
    [consulta],
  )
  return useSyncExternalStore(
    suscribir,
    () => window.matchMedia(consulta).matches,
    () => valorServidor,
  )
}

/** true si el usuario pidió reducir el movimiento. Todo componente animado lo consulta acá. */
export function useReducedMotion(): boolean {
  return useMediaQuery(CONSULTA.movimientoReducido)
}
