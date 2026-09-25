import { Fraunces, IBM_Plex_Mono, Inter_Tight } from 'next/font/google'

// Tipografías de docs/02 §3 (D-006), autohospedadas por next/font.

export const fraunces = Fraunces({
  subsets: ['latin', 'latin-ext'],
  axes: ['opsz'],
  style: 'normal',
  display: 'swap',
  variable: '--font-fraunces',
})

// Itálica aparte y sin precarga: solo se usa para una palabra de énfasis por titular (docs/02 §3.2).
export const frauncesItalic = Fraunces({
  subsets: ['latin', 'latin-ext'],
  axes: ['opsz'],
  style: 'italic',
  display: 'swap',
  preload: false,
  variable: '--font-fraunces-italic',
})

export const interTight = Inter_Tight({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-inter-tight',
})

export const plexMono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-plex-mono',
})

export const fontVariables = [fraunces, frauncesItalic, interTight, plexMono]
  .map((font) => font.variable)
  .join(' ')
