import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { PaginaProyecto } from '@/components/paginas/proyectos/PaginaProyecto'
import { JsonLd } from '@/components/seo/JsonLd'
import { contextoDeSecciones } from '@/lib/contexto'
import { mediaDesdeCMS, type MediaData } from '@/lib/media'
import { llevaAvisoIlustrativas, proyectoSiguiente } from '@/lib/proyectos'
import { getAjustes, getContacto } from '@/lib/queries/globales'
import { getPagina } from '@/lib/queries/paginas'
import { getProyecto, getProyectos } from '@/lib/queries/proyectos'
import { rutaPublica } from '@/lib/rutas'
import { buildMetadata } from '@/lib/seo/metadata'
import { type Miga, schemaMigas, schemaProyecto } from '@/lib/seo/schemas'
import { urlDelSitio } from '@/lib/seo/sitio'
import { UI } from '@/lib/ui-strings'

type Props = { params: Promise<{ slug: string }> }

const SLUG_LISTADO = 'proyectos'

export async function generateStaticParams() {
  return (await getProyectos()).flatMap((p) => (p.slug ? [{ slug: p.slug }] : []))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const p = await getProyecto(slug)
  if (!p) return {}
  return buildMetadata({
    ruta: rutaPublica('proyectos', p.slug),
    meta: p.meta,
    titulo: p.titulo,
    descripcion: p.resumen,
    imagen: mediaDesdeCMS(p.portada),
    // Un proyecto de ejemplo no se indexa (docs/06 §1.2).
    noindex: p.esPlaceholder ?? false,
    // Un caso de obra es un artículo (docs/08 §2).
    tipo: 'article',
  })
}

/** Página de proyecto o caso de estudio: una por documento de la colección, sin código nuevo. */
export default async function Proyecto({ params }: Props) {
  const { slug } = await params
  const [p, lista, listado, ajustes, contacto] = await Promise.all([
    getProyecto(slug),
    getProyectos(),
    getPagina(SLUG_LISTADO),
    getAjustes(),
    getContacto(),
  ])
  if (!p || !ajustes.plantillaProyecto) notFound()

  const ruta = rutaPublica('proyectos', p.slug)
  const migas: Miga[] = [
    { nombre: UI.migaInicio, ruta: '/' },
    { nombre: listado?.titulo ?? UI.proyectos.migas, ruta: '/proyectos' },
    { nombre: p.titulo, ruta },
  ]
  const contexto = { ...contextoDeSecciones(ajustes, contacto), ruta }
  const base = urlDelSitio()
  const docs = [p.portada, ...(p.galeria ?? []).map((g) => g.imagen)]
  // Imágenes ilustrativas no van al schema como si fueran la obra (docs/11 §4).
  const imagenes = llevaAvisoIlustrativas(p, docs)
    ? []
    : docs.map(mediaDesdeCMS).filter((m): m is MediaData => m !== null)

  return (
    <>
      <PaginaProyecto
        proyecto={p}
        textos={ajustes.plantillaProyecto}
        migas={migas}
        contexto={contexto}
        siguiente={proyectoSiguiente(lista, p.slug ?? slug)}
      />
      <JsonLd
        data={[
          schemaMigas(base, migas),
          // Solo proyectos reales (docs/08 §4): uno de ejemplo no se presenta como obra.
          ...(p.esPlaceholder
            ? []
            : [
                schemaProyecto(base, {
                  nombre: p.titulo,
                  descripcion: p.resumen,
                  ruta,
                  imagenes,
                  anio: p.anio,
                  ubicacion: p.ubicacion,
                }),
              ]),
        ]}
      />
    </>
  )
}
