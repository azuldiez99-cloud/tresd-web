/**
 * Verificación de contraste WCAG 2.2 a partir de src/styles/tokens.css (fuente única de HEX).
 * La usan el test de contraste y la guía interna /dev/estilos, así la tabla nunca queda desactualizada.
 */

export const TEMAS = ['crema', 'lino', 'carbon', 'nogal', 'cobre'] as const
export type Tema = (typeof TEMAS)[number]

export type Uso = 'texto' | 'ui'

/** Mínimos WCAG AA: 4,5:1 para texto normal (1.4.3), 3:1 para componentes y foco (1.4.11). */
export const MINIMO: Record<Uso, number> = { texto: 4.5, ui: 3 }

export type Regla = { fg: string; bg: string; uso: Uso; descripcion: string }

/** Combinaciones que los componentes usan en cualquier tema. */
export const REGLAS: Regla[] = [
  { fg: 'fg-heading', bg: 'bg', uso: 'texto', descripcion: 'Títulos' },
  { fg: 'fg', bg: 'bg', uso: 'texto', descripcion: 'Texto de cuerpo' },
  { fg: 'fg-muted', bg: 'bg', uso: 'texto', descripcion: 'Texto secundario, captions, eyebrows' },
  { fg: 'link', bg: 'bg', uso: 'texto', descripcion: 'Link' },
  { fg: 'link-hover', bg: 'bg', uso: 'texto', descripcion: 'Link en hover' },
  { fg: 'fg-heading', bg: 'bg-surface', uso: 'texto', descripcion: 'Títulos sobre superficie' },
  {
    fg: 'fg',
    bg: 'bg-surface',
    uso: 'texto',
    descripcion: 'Texto sobre superficie (inputs, paneles)',
  },
  {
    fg: 'fg-muted',
    bg: 'bg-surface',
    uso: 'texto',
    descripcion: 'Texto secundario sobre superficie',
  },
  { fg: 'on-cta', bg: 'cta', uso: 'texto', descripcion: 'Texto de botón primario' },
  { fg: 'on-cta-hover', bg: 'cta-hover', uso: 'texto', descripcion: 'Botón primario en hover' },
  { fg: 'selection-fg', bg: 'selection-bg', uso: 'texto', descripcion: 'Texto seleccionado' },
  { fg: 'border-ui', bg: 'bg', uso: 'ui', descripcion: 'Borde de controles sobre el fondo' },
  {
    fg: 'border-ui',
    bg: 'bg-surface',
    uso: 'ui',
    descripcion: 'Borde de controles sobre superficie',
  },
  { fg: 'focus', bg: 'bg', uso: 'ui', descripcion: 'Anillo de foco' },
  {
    fg: 'accent-text',
    bg: 'bg',
    uso: 'texto',
    descripcion: 'Acento en texto chico: eyebrows e índices en mono',
  },
  {
    fg: 'accent',
    bg: 'bg',
    uso: 'ui',
    descripcion: 'Acento: índices grandes, líneas de cota (no texto chico)',
  },
]

const HEX = /^#[0-9a-f]{6}$/i

export function luminancia(hex: string): number {
  if (!HEX.test(hex)) throw new Error(`Color inválido: ${hex}`)
  const [r, g, b] = [1, 3, 5].map((i) => {
    const canal = parseInt(hex.slice(i, i + 2), 16) / 255
    return canal <= 0.03928 ? canal / 12.92 : ((canal + 0.055) / 1.055) ** 2.4
  }) as [number, number, number]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contraste(a: string, b: string): number {
  const [claro, oscuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x) as [number, number]
  return (claro + 0.05) / (oscuro + 0.05)
}

/** Lee la paleta `--p-*` de tokens.css. */
export function leerPaleta(css: string): Record<string, string> {
  const paleta: Record<string, string> = {}
  for (const [, nombre, hex] of css.matchAll(/--p-([a-z-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) {
    if (nombre && hex) paleta[nombre] = hex.toLowerCase()
  }
  return paleta
}

/** Resuelve los tokens semánticos de cada tema a HEX. Los temas heredan lo que no redefinen de crema. */
export function resolverTemas(css: string): Record<Tema, Record<string, string>> {
  const paleta = leerPaleta(css)
  const bloques: Partial<Record<Tema, Record<string, string>>> = {}

  for (const [, tema, cuerpo] of css.matchAll(/\[data-theme='([a-z]+)'\]\s*\{([^}]*)\}/g)) {
    if (!tema || !cuerpo || !TEMAS.includes(tema as Tema)) continue
    const vars: Record<string, string> = {}
    for (const [, token, ref] of cuerpo.matchAll(/--([a-z-]+):\s*var\(--p-([a-z-]+)\)\s*;/g)) {
      if (!token || !ref) continue
      const hex = paleta[ref]
      if (!hex)
        throw new Error(`El token --${token} del tema ${tema} usa --p-${ref}, que no existe`)
      vars[token] = hex
    }
    bloques[tema as Tema] = vars
  }

  const base = bloques.crema
  if (!base) throw new Error('No se encontró el tema base [data-theme=crema] en tokens.css')

  return Object.fromEntries(TEMAS.map((tema) => [tema, { ...base, ...bloques[tema] }])) as Record<
    Tema,
    Record<string, string>
  >
}

export type Resultado = Regla & { tema: Tema; ratio: number; minimo: number; cumple: boolean }

export function verificarContrastes(css: string): Resultado[] {
  const temas = resolverTemas(css)
  return TEMAS.flatMap((tema) =>
    REGLAS.map((regla) => {
      const fg = temas[tema][regla.fg]
      const bg = temas[tema][regla.bg]
      if (!fg || !bg) throw new Error(`Falta --${regla.fg} o --${regla.bg} en el tema ${tema}`)
      const ratio = contraste(fg, bg)
      const minimo = MINIMO[regla.uso]
      return { ...regla, tema, ratio, minimo, cumple: ratio >= minimo }
    }),
  )
}
