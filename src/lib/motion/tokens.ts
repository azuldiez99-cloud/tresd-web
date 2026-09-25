/**
 * Tokens de movimiento para el código que anima desde JS (docs/07 §2). La fuente es
 * src/styles/tokens.css; un test verifica que estos valores coincidan con los de ahí.
 */

/** Duraciones en milisegundos. */
export const DURACION = {
  /** hover, foco, cambios de color */
  rapida: 150,
  /** menús, dialogs, botones */
  base: 240,
  /** reveals de sección */
  lenta: 600,
  /** zoom del hero, líneas que se dibujan */
  muyLenta: 1200,
} as const

export const CURVA = {
  /** Entradas (default). */
  salida: 'cubic-bezier(0.22, 1, 0.36, 1)',
  /** Cambios de estado. */
  entradaSalida: 'cubic-bezier(0.65, 0, 0.35, 1)',
  /** Salidas, siempre cortas. */
  entrada: 'cubic-bezier(0.55, 0, 1, 0.45)',
} as const

/** Pausa entre elementos escalonados; como máximo 3 pasos (docs/07 §3). */
export const ESCALONADO_MS = 80
export const ESCALONADO_MAX = 3

/** Recorrido total del parallax como fracción de la altura del marco (máximo 8 %). */
export const PARALLAX_RECORRIDO = 0.08
