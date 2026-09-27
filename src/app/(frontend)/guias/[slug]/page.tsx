import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { PaginaGuia } from '@/components/paginas/guias/PaginaGuia'
import { JsonLd } from '@/components/seo/JsonLd'
import { contextoDeSecciones } from '@/lib/contexto'
import { mediaDesdeCMS } from '@/lib/media'
import { getAjustes, getContacto } from '@/lib/queries/globales'
import { getGuia, getGuias } from '@/lib/queries/guias'
import { getPagina } from '@/lib/queries/paginas'
import { rutaPublica } from '@/lib/rutas'
import { buildMetadata } from '@/lib/seo/metadata'
import { type Miga, schemaArticulo, schemaMigas, schemaPreguntas } from '@/lib/seo/schemas'
import { urlDelSitio } from '@/lib/seo/sitio'
import { UI } from '@/lib/ui-strings'

type Props = { params: Promise<{ slug: string }> }

const SLUG_LISTADO = 'guias'

export async function generateStaticParams() {
  return (await getGuias()).flatMap((g) => (g.slug ? [{ slug: g.slug }] : []))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const g = await getGuia(slug)
  if (!g) return {}
  return buildMetadata({
    ruta: rutaPublica('guias', g.slug),
    meta: g.meta,
    titulo: g.titulo,
    descripcion: g.resumen,
    imagen: mediaDesdeCMS(g.portada),
    // Una guía de ejemplo (contenido sin validar por TRES D) no se indexa.
    noindex: g.esPlaceholder ?? false,
    tipo: 'article',
  })
}

/** Página de guía (Paso 5.4): una por documento de la colección, sin código nuevo. */
export default async function Guia({ params }: Props) {
  const { slug } = await params
  const [g, lista, listado, ajustes, contacto] = await Promise.all([
    getGuia(slug),
    getGuias(),
    getPagina(SLUG_LISTADO),
    getAjustes(),
    getContacto(),
  ])
  if (!g || !ajustes.plantillaGuia) notFound()

  const ruta = rutaPublica('guias', g.slug)
  const migas: Miga[] = [
    { nombre: UI.migaInicio, ruta: '/' },
    { nombre: listado?.titulo ?? UI.guias.migas, ruta: '/guias' },
    { nombre: g.titulo, ruta },
  ]
  const contexto = { ...contextoDeSecciones(ajustes, contacto), ruta }
  const base = urlDelSitio()
  const preguntas = g.preguntasFrecuentes ?? []

  return (
    <>
      <PaginaGuia
        guia={g}
        textos={ajustes.plantillaGuia}
        migas={migas}
        contexto={contexto}
        otras={lista.filter((o) => o.id !== g.id).slice(0, 3)}
      />
      <JsonLd
        data={[
          schemaMigas(base, migas),
          // Solo guías reales (docs/08 §4): una de ejemplo todavía no la validó TRES D.
          ...(g.esPlaceholder
            ? []
            : [
                schemaArticulo(base, {
                  titulo: g.titulo,
                  descripcion: g.resumen,
                  ruta,
                  imagen: mediaDesdeCMS(g.portada),
                  publicado: g.createdAt,
                  modificado: g.fechaRevision ?? g.updatedAt,
                }),
                ...(preguntas.length ? [schemaPreguntas(preguntas)] : []),
              ]),
        ]}
      />
    </>
  )
}
