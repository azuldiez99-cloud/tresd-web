/**
 * Preferencias de movimiento en un solo lugar (docs/07 §5). Las mismas consultas están en
 * globals.css: si cambia una, cambian las dos.
 */
export const CONSULTA = {
  movimientoReducido: '(prefers-reduced-motion: reduce)',
  /** Parallax y efectos atados al scroll: solo desde desktop y sin movimiento reducido. */
  parallax: '(min-width: 64rem) and (prefers-reduced-motion: no-preference)',
  /** Escenas fijas que avanzan con el scroll (Proceso): desktop con alto suficiente para el escenario. */
  escenaFija:
    '(min-width: 64rem) and (min-height: 47.5rem) and (prefers-reduced-motion: no-preference)',
  // En globals.css suma (scripting: enabled): sin JS no hay escena fija (la decide el CSS, D-039).
} as const

/** Evalúa una media query en el navegador. En el servidor devuelve false. */
export function coincide(consulta: string): boolean {
  return typeof window !== 'undefined' && window.matchMedia(consulta).matches
}

export function prefiereMovimientoReducido(): boolean {
  return coincide(CONSULTA.movimientoReducido)
}
