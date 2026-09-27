import type { Schema } from '@/lib/seo/schemas'

/**
 * Datos estructurados en JSON-LD. Único uso permitido de dangerouslySetInnerHTML (docs/04 §5.3):
 * se escapa `<` para que un texto del CMS no pueda cerrar el <script>.
 */
export function JsonLd({ data }: { data: Schema | Schema[] }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
