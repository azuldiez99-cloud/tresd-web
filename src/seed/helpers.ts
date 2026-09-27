// Constructores de valores con la forma exacta de los campos del CMS (src/fields).

type Coleccion = 'paginas' | 'tipologias' | 'proyectos' | 'guias'

export const ruta = (path: string) => ({ tipo: 'ruta' as const, ruta: path, nuevaPestana: false })

export const interno = (relationTo: Coleccion, value: number) => ({
  tipo: 'interno' as const,
  documento: { relationTo, value },
  nuevaPestana: false,
})

type Destino = ReturnType<typeof ruta> | ReturnType<typeof interno>

export const cta = (
  label: string,
  opciones: {
    accion?: 'link' | 'presupuesto' | 'whatsapp'
    variante?: 'primario' | 'secundario'
    link?: Destino
    idTracking?: string
  } = {},
) => ({
  label,
  accion: opciones.accion ?? 'link',
  variante: opciones.variante ?? 'primario',
  ...(opciones.link ? { link: opciones.link } : {}),
  ...(opciones.idTracking ? { idTracking: opciones.idTracking } : {}),
})

const nodoTexto = (text: string) => ({
  type: 'text',
  text,
  format: 0,
  style: '',
  mode: 'normal',
  detail: 0,
  version: 1,
})

/** Texto con links internos "[proyectos](/proyectos)" → nodos de texto y de link de Lexical. */
function enlinea(texto: string) {
  return texto
    .split(/(\[[^\]]+\]\([^)]+\))/)
    .filter(Boolean)
    .map((parte) => {
      const link = parte.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (!link) return nodoTexto(parte)
      return {
        type: 'link',
        version: 3,
        direction: 'ltr',
        format: '',
        indent: 0,
        fields: { linkType: 'custom', url: link[2], newTab: false },
        children: [nodoTexto(link[1]!)],
      }
    })
}

/**
 * Texto enriquecido de Lexical a partir de párrafos (y títulos H2 con el prefijo "## "). Los
 * párrafos admiten links internos con la forma "[texto](/ruta)".
 */
export function richText(bloques: string[]) {
  return {
    root: {
      type: 'root',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      children: bloques.map((texto) => {
        const esTitulo = texto.startsWith('## ')
        return esTitulo
          ? {
              type: 'heading',
              tag: 'h2',
              format: '',
              indent: 0,
              version: 1,
              direction: 'ltr',
              children: [nodoTexto(texto.slice(3))],
            }
          : {
              type: 'paragraph',
              format: '',
              indent: 0,
              version: 1,
              direction: 'ltr',
              textFormat: 0,
              textStyle: '',
              children: enlinea(texto),
            }
      }),
    },
  }
}
