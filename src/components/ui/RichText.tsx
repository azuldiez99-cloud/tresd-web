import type {
  DefaultNodeTypes,
  DefaultTypedEditorState,
  SerializedLinkNode,
} from '@payloadcms/richtext-lexical'
import {
  type JSXConvertersFunction,
  RichText as LexicalRichText,
} from '@payloadcms/richtext-lexical/react'

import { cn } from '@/lib/cn'
import { textoDeNodo } from '@/lib/guias'
import { mediaDesdeCMS } from '@/lib/media'
import { rutaPublica } from '@/lib/rutas'
import type { Media as MediaDoc } from '@/payload-types'

import { Heading, type NivelTitulo } from './Heading'
import { Media } from './Media'
import { Text } from './Text'
import { TextLink } from './TextLink'

const NIVELES: NivelTitulo[] = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']

/** Links internos del editor → ruta pública del documento (el documento tiene que venir poblado). */
function hrefInterno(nodo: SerializedLinkNode): string {
  const doc = nodo.fields.doc
  if (!doc) return '/'
  const slug = typeof doc.value === 'object' && doc.value ? doc.value.slug : undefined
  return rutaPublica(doc.relationTo, slug)
}

function hrefDeLink(nodo: SerializedLinkNode): string {
  return nodo.fields.linkType === 'internal' ? hrefInterno(nodo) : (nodo.fields.url ?? '#')
}

type RichTextProps = {
  data: DefaultTypedEditorState | null | undefined
  /**
   * Nivel que toma un H2 del editor. Si el texto va dentro de una sección que ya tiene su H2,
   * pasar `h3` para no romper la jerarquía (docs/02 §3.2). Un H1 del editor nunca queda como H1.
   */
  nivelBase?: 'h2' | 'h3'
  /** Id para cada H2 del editor (índice de una guía, `crearAnclas`); sin id si devuelve undefined. */
  anclas?: (texto: string) => string | undefined
  className?: string
}

/** Renderiza el texto enriquecido de Lexical con los primitivos del sitio (sin estilos propios). */
export function RichText({ data, nivelBase = 'h2', anclas, className }: RichTextProps) {
  if (!data?.root?.children?.length) return null
  const desplazamiento = nivelBase === 'h3' ? 1 : 0

  const converters: JSXConvertersFunction<DefaultNodeTypes> = ({ defaultConverters }) => ({
    ...defaultConverters,
    paragraph: ({ node, nodesToJSX }) =>
      // Los párrafos vacíos (Enter de más en el editor) no dejan huecos.
      node.children.length === 0 ? null : <Text>{nodesToJSX({ nodes: node.children })}</Text>,
    heading: ({ node, nodesToJSX }) => {
      const indice = Math.max(NIVELES.indexOf(node.tag), 1) + desplazamiento
      const nivel = NIVELES[Math.min(indice, 5)] ?? 'h6'
      const id = nivel === 'h2' ? anclas?.(textoDeNodo(node)) : undefined
      return (
        <Heading as={nivel} id={id} className={id && 'scroll-mt-header'}>
          {nodesToJSX({ nodes: node.children })}
        </Heading>
      )
    },
    quote: ({ node, nodesToJSX }) => (
      <blockquote className="border-l border-border pl-5 text-lead text-fg-heading">
        {nodesToJSX({ nodes: node.children })}
      </blockquote>
    ),
    list: ({ node, nodesToJSX }) => {
      const Tag = node.tag === 'ol' ? 'ol' : 'ul'
      return (
        <Tag className={cn('space-y-2 pl-5', Tag === 'ol' ? 'list-decimal' : 'list-disc')}>
          {nodesToJSX({ nodes: node.children })}
        </Tag>
      )
    },
    link: ({ node, nodesToJSX }) => (
      <TextLink href={hrefDeLink(node)} nuevaPestana={node.fields.newTab}>
        {nodesToJSX({ nodes: node.children })}
      </TextLink>
    ),
    autolink: ({ node, nodesToJSX }) => (
      <TextLink href={node.fields.url ?? '#'} nuevaPestana={node.fields.newTab}>
        {nodesToJSX({ nodes: node.children })}
      </TextLink>
    ),
    horizontalrule: () => <hr className="border-border" />,
    upload: ({ node }) => {
      const media = mediaDesdeCMS(node.value as MediaDoc | number)
      if (!media) return null
      return (
        <Media
          media={media}
          sizes="(min-width: 48rem) 68ch, calc(100vw - 2.5rem)"
          className="my-8"
        />
      )
    },
  })

  return (
    <LexicalRichText data={data} converters={converters} className={cn('rich-text', className)} />
  )
}
