import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { PaginaTipologia } from '@/components/paginas/tipologia/PaginaTipologia'
import { JsonLd } from '@/components/seo/JsonLd'
import { mostrarAvisos } from '@/lib/ajustes'
import { whatsappDeTipologia } from '@/lib/contacto'
import { contextoDeSecciones } from '@/lib/contexto'
import { mediaDesdeCMS } from '@/lib/media'
import { getAjustes, getContacto, getHome } from '@/lib/queries/globales'
import { getGuiasDeTipologia } from '@/lib/queries/guias'
import { getPagina, getTipologia, getTipologias } from '@/lib/queries/paginas'
import { rutaPublica } from '@/lib/rutas'
import { datosDelSitio } from '@/lib/seo/datos'
import { buildMetadata } from '@/lib/seo/metadata'
import { type Miga, schemaMigas, schemaPreguntas, schemaServicio } from '@/lib/seo/schemas'
import { UI } from '@/lib/ui-strings'

type Props = { params: Promise<{ slug: string }> }

const SLUG_HUB = 'muebles-a-medida'

export async function generateStaticParams() {
  return (await getTipologias()).map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const t = await getTipologia(slug)
  if (!t) return {}
  return buildMetadata({
    ruta: rutaPublica('tipologias', t.slug),
    meta: t.meta,
    titulo: t.titular || t.nombre,
    descripcion: t.resumen,
    imagen: mediaDesdeCMS(t.imagenPortada),
    noindex: t.esPlaceholder ?? false,
  })
}

/** Página de tipología (docs/06 §5): una por documento de la colección, sin código nuevo. */
export default async function Tipologia({ params }: Props) {
  const { slug } = await params
  const [t, hub, home, ajustes, contacto, sitio] = await Promise.all([
    getTipologia(slug),
    getPagina(SLUG_HUB),
    getHome(),
    getAjustes(),
    getContacto(),
    datosDelSitio(),
  ])
  if (!t) notFound()
  const guias = await getGuiasDeTipologia(t.id)

  const ruta = rutaPublica('tipologias', t.slug)
  const migas: Miga[] = [
    { nombre: UI.migaInicio, ruta: '/' },
    { nombre: hub?.titulo ?? t.nombre, ruta: rutaPublica('paginas', SLUG_HUB) },
    { nombre: t.nombre, ruta },
  ]
  const contexto = {
    ...contextoDeSecciones(ajustes, contacto),
    whatsapp: whatsappDeTipologia(contacto, mostrarAvisos(ajustes), t),
    parametrosPresupuesto: { tipologia: t.slug },
  }
  const proceso = home.layout?.find((b) => b.blockType === 'proceso' && !b.oculto)
  const pasos =
    proceso?.blockType === 'proceso'
      ? (proceso.pasos ?? []).map((p) => ({ titulo: p.titulo, frase: p.frase }))
      : []
  const preguntas = t.preguntasFrecuentes ?? []

  // Schema solo con contenido real (docs/08 §4): nada de Service ni FAQPage en tipologías de ejemplo.
  const schemas = [
    schemaMigas(sitio.base, migas),
    ...(t.esPlaceholder
      ? []
      : [
          schemaServicio(sitio, {
            nombre: t.titular || t.nombre,
            descripcion: t.resumen,
            ruta,
            imagen: mediaDesdeCMS(t.imagenPortada),
          }),
          ...(preguntas.length ? [schemaPreguntas(preguntas)] : []),
        ]),
  ]

  return (
    <>
      {ajustes.plantillaTipologia && (
        <PaginaTipologia
          tipologia={t}
          textos={ajustes.plantillaTipologia}
          pasos={pasos}
          migas={migas}
          contexto={contexto}
          guias={guias}
        />
      )}
      <JsonLd data={schemas} />
    </>
  )
}
