import type { DatosContacto } from '@/lib/contacto'
import { UI } from '@/lib/ui-strings'

/** Una página listada en /llms.txt: el título que se lee en la página y su descripción. */
export type EntradaLlms = { titulo: string; ruta: string; descripcion?: string | null }

export type DatosLlms = {
  base: string
  nombre: string
  descripcion?: string | null
  /** Solo datos confirmados: `datosDeContacto(…, false)`. */
  contacto: DatosContacto
  secciones: { titulo: string; entradas: EntradaLlms[] }[]
}

const linea = (texto: string) => texto.replace(/\s+/g, ' ').trim()

/**
 * /llms.txt (llmstxt.org, docs/08 §8): resumen de la empresa y sus páginas para buscadores de IA,
 * en Markdown. Sale del CMS con las mismas reglas que el sitemap (nada de ejemplo, nada fuera de
 * los buscadores) y solo con datos de contacto confirmados. Las secciones vacías no se escriben.
 */
export function armarLlms(d: DatosLlms): string {
  const url = (ruta: string) => new URL(ruta, `${d.base}/`).href
  const c = d.contacto
  const datos = [
    c.taller && `${UI.llms.taller}: ${c.taller.texto}`,
    c.localidades.length &&
      `${UI.llms.zona}: ${c.localidades.map((z) => `${z.localidades.join(', ')} (${z.provincia})`).join('; ')}`,
    c.telefono && `${UI.llms.telefono}: ${c.telefono.texto}`,
    c.whatsapp && `${UI.llms.whatsapp}: ${c.whatsapp.visible}`,
    c.email && `${UI.llms.email}: ${c.email.texto}`,
    ...c.redes.map((r) => `${UI.redes[r.red] ?? r.red}: ${r.url}`),
  ].filter((x): x is string => Boolean(x))

  const partes = [`# ${d.nombre}`]
  if (d.descripcion) partes.push(`> ${linea(d.descripcion)}`)
  if (datos.length) partes.push(datos.map((x) => `- ${x}`).join('\n'))
  for (const s of d.secciones) {
    if (!s.entradas.length) continue
    const items = s.entradas.map(
      (e) =>
        `- [${linea(e.titulo)}](${url(e.ruta)})${e.descripcion ? `: ${linea(e.descripcion)}` : ''}`,
    )
    partes.push(`## ${s.titulo}\n\n${items.join('\n')}`)
  }
  return `${partes.join('\n\n')}\n`
}
