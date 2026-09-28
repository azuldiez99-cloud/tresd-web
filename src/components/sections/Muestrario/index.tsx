import { BotonCta } from '@/components/layout/BotonCta.client'
import { Reveal } from '@/components/motion'
import { Container, Eyebrow, Heading, Section, Text } from '@/components/ui'
import { resolverCta } from '@/lib/links'
import { mediaDesdeCMS } from '@/lib/media'
import {
  type ChipMuestra,
  completarPlantilla,
  repartirEnDosFilas,
  resolverFila,
  type ResumenCatalogo,
  resumirCatalogo,
} from '@/lib/muestrario'
import { rutaPublica } from '@/lib/rutas'
import type { Materiale as Placa } from '@/payload-types'

import type { Bloque, ContextoSeccion } from '../types'
import { MuestrarioFilas } from './Muestrario.client'

const ID_TITULO = 'muestrario-titulo'

/** Lo que la vista usa de cada placa (la consulta del muestrario trae solo esto). */
export type PlacaMuestrario = Pick<
  Placa,
  'id' | 'nombre' | 'slug' | 'codigo' | 'linea' | 'resistenteHumedad' | 'imagenTextura'
> &
  Partial<Pick<Placa, 'colorReferencia'>>

const nombreLinea = (linea: Placa['linea']): string | null =>
  linea && typeof linea === 'object' ? linea.nombre : null

/** La ficha de una placa, o null si no tiene foto (no se muestra en el muestrario). */
export function chipDesdePlaca(p: PlacaMuestrario): ChipMuestra | null {
  const textura = mediaDesdeCMS(p.imagenTextura)
  if (!textura) return null
  return {
    id: p.id,
    slug: p.slug,
    modelo: p.nombre,
    codigo: p.codigo ?? null,
    linea: nombreLinea(p.linea),
    href: rutaPublica('materiales', p.slug),
    textura,
    color: p.colorReferencia ?? null,
  }
}

type VistaProps = {
  bloque: Bloque<'muestrario'>
  contexto: ContextoSeccion
  /** Las placas publicadas del catálogo: de ahí salen las fichas y los números. */
  placas: PlacaMuestrario[]
}

/**
 * Muestrario de placas (Paso 5.2d): resumen del catálogo como un muestrario de taller. Texto a la
 * izquierda y bajada a la derecha, dos filas de fichas a lo ancho de la pantalla, y abajo los
 * números del catálogo y el link a /materiales.
 */
export function MuestrarioSection({ bloque, contexto, placas }: VistaProps) {
  const chips = new Map<number, ChipMuestra>()
  for (const p of placas) {
    const chip = chipDesdePlaca(p)
    if (chip) chips.set(chip.id, chip)
  }
  const cargadas = [resolverFila(bloque.fila1, chips), resolverFila(bloque.fila2, chips)]
  const filas = (
    cargadas.some((f) => f.length > 0) ? cargadas : repartirEnDosFilas([...chips.values()])
  ).filter((f) => f.length > 0)
  if (filas.length === 0) return null

  const numeros: ResumenCatalogo = resumirCatalogo(
    placas.map((p) => ({ linea: nombreLinea(p.linea), resistenteHumedad: !!p.resistenteHumedad })),
  )
  const cta = resolverCta(bloque.cta, contexto.whatsapp)

  return (
    <Section
      tituloId={ID_TITULO}
      id={bloque.idAncla ?? undefined}
      tema={bloque.tema}
      className="overflow-clip"
    >
      <Container>
        <Reveal className="grid gap-y-4 lg:grid-cols-12 lg:items-end lg:gap-x-gutter">
          <div className="lg:col-span-7">
            {bloque.eyebrow && <Eyebrow className="mb-4">{bloque.eyebrow}</Eyebrow>}
            <Heading as="h2" id={ID_TITULO}>
              {completarPlantilla(bloque.titular, numeros)}
            </Heading>
          </div>
          {bloque.texto && (
            <Text tamano="lead" className="max-w-[40ch] lg:col-span-4 lg:col-start-9">
              {completarPlantilla(bloque.texto, numeros)}
            </Text>
          )}
        </Reveal>
      </Container>

      <MuestrarioFilas filas={filas} />

      {(bloque.datos || cta) && (
        <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {bloque.datos && (
            <p className="text-medida text-fg-heading">
              {completarPlantilla(bloque.datos, numeros)}
            </p>
          )}
          {cta && <BotonCta cta={cta} flecha />}
        </Container>
      )}
    </Section>
  )
}

type Props = { bloque: Bloque<'muestrario'>; contexto: ContextoSeccion }

/** Trae las placas publicadas; las filas y los números salen de ellas. */
export async function Muestrario({ bloque, contexto }: Props) {
  // Import dinámico: RenderBlocks y las demás secciones se pueden importar sin cargar Payload.
  const { getPlacasMuestrario } = await import('@/lib/queries/materiales')
  return (
    <MuestrarioSection bloque={bloque} contexto={contexto} placas={await getPlacasMuestrario()} />
  )
}
