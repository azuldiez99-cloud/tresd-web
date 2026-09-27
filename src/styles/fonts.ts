import { Fraunces, IBM_Plex_Mono, Inter_Tight } from 'next/font/google'

// Tipografías de docs/02 §3 (D-006), autohospedadas por next/font. Solo el subset latin: cubre el
// español (tildes, ñ, ü, ¿, ¡); latin-ext duplicaba archivos precargados (D-041).

export const fraunces = Fraunces({
  subsets: ['latin'],
  axes: ['opsz'],
  style: 'normal',
  display: 'swap',
  variable: '--font-fraunces',
})

// Itálica aparte y sin precarga: solo se usa para una palabra de énfasis por titular (docs/02 §3.2).
export const frauncesItalic = Fraunces({
  subsets: ['latin'],
  axes: ['opsz'],
  style: 'italic',
  display: 'swap',
  preload: false,
  variable: '--font-fraunces-italic',
})

export const interTight = Inter_Tight({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter-tight',
})

// Sin precarga: solo rótulos chicos (índices, cotas, marca de ejemplo), nunca el LCP (docs/10 §3.2).
export const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  preload: false,
  variable: '--font-plex-mono',
})

export const fontVariables = [fraunces, frauncesItalic, interTight, plexMono]
  .map((font) => font.variable)
  .join(' ')
