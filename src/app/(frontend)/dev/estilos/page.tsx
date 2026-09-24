import { readFileSync } from 'node:fs'
import path from 'node:path'

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { leerPaleta, TEMAS, verificarContrastes } from '@/lib/design/contrast'

// Guía de estilos interna (Paso 1.2). Solo en desarrollo; en producción responde 404.
// Los textos de muestra son de uso interno, no contenido del sitio.

export const metadata: Metadata = {
  title: 'Guía de estilos · interna',
  robots: { index: false, follow: false },
}

const ESTILOS_TIPOGRAFICOS = [
  { clase: 'text-h1', nombre: 'H1 / Display', detalle: 'Fraunces 400 · 40 → 88 px · 1.02' },
  { clase: 'text-h2', nombre: 'H2', detalle: 'Fraunces 400 · 32 → 60 px · 1.08' },
  { clase: 'text-h3', nombre: 'H3', detalle: 'Inter Tight 500 · 20 → 26 px · 1.25' },
  { clase: 'text-h4', nombre: 'H4', detalle: 'Inter Tight 600 · 18 px · 1.35' },
  { clase: 'text-lead', nombre: 'Lead', detalle: 'Inter Tight 400 · 18 → 21 px · 1.55' },
  { clase: 'text-body', nombre: 'Body', detalle: 'Inter Tight 400 · 16 / 17 px · 1.6' },
  { clase: 'text-small', nombre: 'Small', detalle: 'Inter Tight 400 · 14 px · 1.5' },
  { clase: 'text-nav', nombre: 'Navegación', detalle: 'Inter Tight 500 · 15 px' },
  {
    clase: 'text-eyebrow',
    nombre: 'Eyebrow / índice',
    detalle: 'Plex Mono 500 · 12 / 13 px · mayúsculas',
  },
  { clase: 'text-caption', nombre: 'Caption', detalle: 'Inter Tight 400 · 13 px · 1.45' },
  {
    clase: 'text-medida',
    nombre: 'Medida / caption técnico',
    detalle: 'Plex Mono 400 · 12 px · tabular',
  },
] as const

const MUESTRA_TITULAR = 'Diseñamos, fabricamos e instalamos muebles a medida.'
const MUESTRA_TEXTO =
  'Cocinas, placares y dormitorios para casas, departamentos y edificios. Taller propio y un solo responsable de principio a fin.'

const SECCIONES = [
  ['paleta', 'Paleta'],
  ['temas', 'Temas y controles'],
  ['tipografia', 'Tipografía'],
  ['espaciado', 'Espaciado'],
  ['forma', 'Forma'],
  ['contraste', 'Contraste'],
] as const

export default function EstilosPage() {
  if (process.env.NODE_ENV === 'production') notFound()

  const css = readFileSync(path.join(process.cwd(), 'src/styles/tokens.css'), 'utf8')
  const paleta = leerPaleta(css)
  const resultados = verificarContrastes(css)
  const fallas = resultados.filter((r) => !r.cumple).length

  return (
    <main id="contenido" className="mx-auto max-w-content px-margin py-section">
      <header className="mb-16 max-w-measure">
        <p className="text-eyebrow text-fg-muted">Guía interna · no indexar</p>
        <h1 className="mt-4 text-h1">
          Sistema <em>visual</em>
        </h1>
        <p className="mt-6 text-lead">
          Tokens de <code className="text-medida">src/styles/tokens.css</code> (docs/02). Usá{' '}
          <kbd className="text-medida">Tab</kbd> para revisar los estados de foco.
        </p>
        <nav aria-label="Secciones de la guía" className="mt-8">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {SECCIONES.map(([id, nombre]) => (
              <li key={id}>
                <a className="link text-nav" href={`#${id}`}>
                  {nombre}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <section aria-labelledby="paleta" className="border-t border-border pt-12">
        <h2 id="paleta" className="text-h2">
          Paleta
        </h2>
        <p className="mt-2 text-small text-fg-muted">
          Solo referencia: los componentes usan los tokens semánticos, nunca la paleta directa.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-gutter sm:grid-cols-3 lg:grid-cols-5">
          {Object.entries(paleta).map(([nombre, hex]) => (
            <li key={nombre}>
              <div
                className="aspect-square border border-border"
                style={{ backgroundColor: `var(--p-${nombre})` }}
              />
              <p className="mt-2 text-small text-fg-heading">{nombre}</p>
              <p className="text-medida text-fg-muted">{hex}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="temas" className="mt-24 border-t border-border pt-12">
        <h2 id="temas" className="text-h2">
          Temas y controles
        </h2>
        <p className="mt-2 text-small text-fg-muted">
          Cada bloque es una sección con <code className="text-medida">data-theme</code>: los
          componentes no cambian, cambian los tokens.
        </p>
        <div className="mt-8 grid gap-gutter lg:grid-cols-2">
          {TEMAS.map((tema) => (
            <div key={tema} data-theme={tema} className="p-8 lg:p-12">
              <p className="text-eyebrow text-fg-muted">tema · {tema}</p>
              <h3 className="mt-3 text-h3">{MUESTRA_TITULAR}</h3>
              <p className="mt-4 text-body">{MUESTRA_TEXTO}</p>
              <p className="mt-2 text-small text-fg-muted">
                Texto secundario con un{' '}
                <a className="link" href="#temas">
                  link de texto
                </a>
                .
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <a className="btn btn-primary" href="#temas">
                  Pedí tu presupuesto
                  <span aria-hidden="true" className="btn-arrow">
                    →
                  </span>
                </a>
                <a className="btn btn-secondary" href="#temas">
                  Mirá los proyectos
                </a>
              </div>
              <label className="mt-6 block">
                <span className="text-small text-fg-heading">Localidad</span>
                <input className="input mt-2" type="text" name={`localidad-${tema}`} />
              </label>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="tipografia" className="mt-24 border-t border-border pt-12">
        <h2 id="tipografia" className="text-h2">
          Tipografía
        </h2>
        <dl className="mt-8 divide-y divide-border">
          {ESTILOS_TIPOGRAFICOS.map(({ clase, nombre, detalle }) => (
            <div key={clase} className="grid gap-4 py-6 lg:grid-cols-12">
              <dt className="lg:col-span-3">
                <span className="block text-small text-fg-heading">{nombre}</span>
                <span className="block text-medida text-fg-muted">
                  .{clase} · {detalle}
                </span>
              </dt>
              <dd className={`${clase} text-fg-heading lg:col-span-9`}>
                {clase === 'text-h1' || clase === 'text-h2' ? (
                  <>
                    Diseñamos, fabricamos e instalamos muebles a <em>medida</em>.
                  </>
                ) : clase === 'text-medida' ? (
                  '1830 × 2600 mm · 18 mm · 01 02 03'
                ) : (
                  MUESTRA_TITULAR
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="espaciado" className="mt-24 border-t border-border pt-12">
        <h2 id="espaciado" className="text-h2">
          Espaciado
        </h2>
        <p className="mt-2 text-small text-fg-muted">
          Base 4 px. En Tailwind: p-1 = 4 px, p-2 = 8, p-3 = 12, p-4 = 16, p-6 = 24, p-8 = 32, p-12
          = 48, p-16 = 64, p-24 = 96, p-32 = 128, p-48 = 192. Entre secciones:{' '}
          <code className="text-medida">py-section</code>. Márgenes y gutter de la grilla:{' '}
          <code className="text-medida">px-margin</code>,{' '}
          <code className="text-medida">gap-gutter</code>.
        </p>
        <ul className="mt-8 space-y-3">
          {Array.from({ length: 11 }, (_, i) => i + 1).map((paso) => (
            <li key={paso} className="flex items-center gap-4">
              <span className="w-24 text-medida text-fg-muted">--space-{paso}</span>
              <span className="block h-3 bg-accent" style={{ width: `var(--space-${paso})` }} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="forma" className="mt-24 border-t border-border pt-12">
        <h2 id="forma" className="text-h2">
          Forma
        </h2>
        <div className="mt-8 flex flex-wrap gap-gutter">
          <div className="flex h-32 w-40 items-end border border-border p-3">
            <span className="text-medida text-fg-muted">radio 0 · hairline</span>
          </div>
          <div className="flex h-32 w-40 items-end rounded-control border border-border-ui p-3">
            <span className="text-medida text-fg-muted">rounded-control · 2 px</span>
          </div>
          <div className="flex h-32 w-40 items-end rounded-chip border border-border-ui p-3">
            <span className="text-medida text-fg-muted">rounded-chip · 4 px</span>
          </div>
          <div className="flex h-32 w-40 items-end bg-surface p-3 shadow-float">
            <span className="text-medida text-fg-muted">shadow-float</span>
          </div>
        </div>
      </section>

      <section aria-labelledby="contraste" className="mt-24 border-t border-border pt-12">
        <h2 id="contraste" className="text-h2">
          Contraste
        </h2>
        <p className="mt-2 text-small text-fg-muted">
          Calculado desde tokens.css (WCAG 2.2): texto ≥ 4,5 · UI y foco ≥ 3.{' '}
          {fallas === 0
            ? 'Todas las combinaciones cumplen AA.'
            : `${fallas} combinaciones NO cumplen.`}
        </p>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-160 text-left text-small">
            <thead>
              <tr className="border-b border-border-ui">
                <th scope="col" className="py-2 pr-4 font-medium">
                  Tema
                </th>
                <th scope="col" className="py-2 pr-4 font-medium">
                  Uso
                </th>
                <th scope="col" className="py-2 pr-4 font-medium">
                  Tokens
                </th>
                <th scope="col" className="py-2 pr-4 text-right font-medium">
                  Ratio
                </th>
                <th scope="col" className="py-2 text-right font-medium">
                  Mínimo
                </th>
              </tr>
            </thead>
            <tbody>
              {resultados.map((r) => (
                <tr key={`${r.tema}-${r.fg}-${r.bg}`} className="border-b border-border">
                  <td className="py-2 pr-4">{r.tema}</td>
                  <td className="py-2 pr-4">{r.descripcion}</td>
                  <td className="py-2 pr-4 text-medida text-fg-muted">
                    --{r.fg} / --{r.bg}
                  </td>
                  <td className="py-2 pr-4 text-right text-medida">
                    {r.ratio.toFixed(2)} {r.cumple ? '' : '✗'}
                  </td>
                  <td className="py-2 text-right text-medida">{r.minimo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}
