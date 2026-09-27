import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

// Texto enriquecido de muestra para la guía interna: un nodo de cada tipo que mapea RichText.

const base = { direction: 'ltr' as const, format: '' as const, indent: 0, version: 1 }
const texto = (text: string, format = 0) => ({
  type: 'text' as const,
  text,
  format,
  style: '',
  mode: 'normal' as const,
  detail: 0,
  version: 1,
})

export const DEMO_RICH_TEXT: DefaultTypedEditorState = {
  root: {
    ...base,
    type: 'root',
    children: [
      {
        ...base,
        type: 'heading',
        tag: 'h2',
        children: [texto('Un título H2 del editor')],
      },
      {
        ...base,
        type: 'paragraph',
        textFormat: 0,
        textStyle: '',
        children: [
          texto('Párrafo con '),
          texto('negrita', 1),
          texto(', '),
          texto('itálica', 2),
          texto(' y un '),
          {
            ...base,
            type: 'link',
            version: 3,
            fields: { linkType: 'custom', url: 'https://example.com', newTab: true },
            children: [texto('link externo')],
          },
          texto('.'),
        ],
      },
      { ...base, type: 'paragraph', textFormat: 0, textStyle: '', children: [] },
      {
        ...base,
        type: 'list',
        listType: 'bullet',
        tag: 'ul',
        start: 1,
        children: [
          {
            ...base,
            type: 'listitem',
            value: 1,
            checked: undefined,
            children: [texto('Relevamiento y medición')],
          },
          {
            ...base,
            type: 'listitem',
            value: 2,
            checked: undefined,
            children: [texto('Fabricación en taller propio')],
          },
        ],
      },
      { ...base, type: 'quote', children: [texto('Una cita destacada en el cuerpo del texto.')] },
    ],
  },
}
