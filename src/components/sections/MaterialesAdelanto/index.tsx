import { BotonCta } from '@/components/layout/BotonCta.client'
import { Reveal } from '@/components/motion'
import { Container, Heading, Section, Text } from '@/components/ui'
import { resolverCta } from '@/lib/links'
import { rotuloTono, textoEspesores } from '@/lib/materiales'
import { mediaDesdeCMS } from '@/lib/media'
import { rutaPublica } from '@/lib/rutas'
import { UI } from '@/lib/ui-strings'
import type { Materiale as Placa } from '@/payload-types'

import type { Bloque, ContextoSeccion } from '../types'
import { type Muestra, Muestrario } from './Muestrario.client'

const ID_TITULO = 'materiales-titulo'

/** docs/06 §4.6: de 8 a 12 muestras (el bloque exige al menos 6 si se eligen a mano). */
export const MAXIMO_MUESTRAS = 12

const nombreDe = (rel: unknown): string | null =>
  rel && typeof rel === 'object' && 'nombre' in rel && typeof rel.nombre === 'string'
    ? rel.nombre
    : null

/** Ficha técnica con lo cargado en el CMS; un dato que falta no se muestra (nunca se inventa). */
export function muestraDesdePlaca(p: Placa): Muestra {
  const familia = nombreDe(p.familia)
  const filas: [string, string | null][] = [
    [UI.ficha.familia, familia],
    [UI.ficha.tono, rotuloTono(p.tono)],
    [UI.ficha.acabado, nombreDe(p.acabado)],
    [UI.ficha.formato, p.formato ?? null],
    [UI.ficha.espesores, textoEspesores(p.espesores)],
    [UI.ficha.codigo, p.codigo ?? null],
    [UI.ficha.marca, p.marca ?? null],
    [UI.ficha.linea, nombreDe(p.linea)],
    [UI.ficha.rh, p.resistenteHumedad ? UI.ficha.rhSi : null],
  ]
  return {
    id: p.id,
    nombre: p.nombre,
    href: rutaPublica('materiales', p.slug),
    familia,
    descripcion: p.descripcion ?? null,
    datos: filas.filter((f): f is [string, string] => Boolean(f[1])),
    formato: p.formato ?? null,
    textura: mediaDesdeCMS(p.imagenTextura),
    color: p.colorReferencia ?? null,
  }
}

type VistaProps = {
  bloque: Bloque<'materialesAdelanto'>
  contexto: ContextoSeccion
  placas: Placa[]
}

/**
 * Materiales (docs/06 §4.6): texto y muestra ampliada a la izquierda, muestrario a la derecha
 * (desde 1024 px). Mobile y tablet: texto, muestrario y link al catálogo; sin ficha.
 */
export function VistaMaterialesAdelanto({ bloque, contexto, placas }: VistaProps) {
  const muestras = placas.slice(0, MAXIMO_MUESTRAS).map(muestraDesdePlaca)
  const cta = resolverCta(bloque.cta, contexto.whatsapp)
  if (muestras.length === 0) return null

  return (
    <Section tituloId={ID_TITULO} id={bloque.idAncla ?? undefined} tema={bloque.tema}>
      <Container className="grid gap-y-10 lg:grid-cols-12 lg:grid-rows-[auto_auto_1fr] lg:gap-x-gutter lg:gap-y-12">
        <Reveal className="lg:col-span-5 lg:row-start-1">
          <Heading as="h2" id={ID_TITULO}>
            {bloque.titular}
          </Heading>
          {bloque.texto && (
            <Text tamano="lead" className="mt-4 max-w-[40ch]">
              {bloque.texto}
            </Text>
          )}
        </Reveal>
        <Muestrario
          muestras={muestras}
          mostrarAvisos={contexto.mostrarAvisos}
          ejemplo={placas.some((p) => p.esPlaceholder)}
        />
        {cta && (
          <div className="lg:col-span-5 lg:row-start-3">
            <BotonCta cta={cta} />
          </div>
        )}
      </Container>
    </Section>
  )
}

type Props = { bloque: Bloque<'materialesAdelanto'>; contexto: ContextoSeccion }

/** Resuelve qué placas mostrar: las elegidas a mano o las destacadas del catálogo. */
export async function MaterialesAdelanto({ bloque, contexto }: Props) {
  // Import dinámico: RenderBlocks y las demás secciones se pueden importar sin cargar Payload.
  const { getPlacasDestacadas } = await import('@/lib/queries/materiales')
  const placas =
    bloque.seleccion === 'manual'
      ? (bloque.materiales ?? []).filter((p): p is Placa => typeof p === 'object')
      : await getPlacasDestacadas(MAXIMO_MUESTRAS)
  return <VistaMaterialesAdelanto bloque={bloque} contexto={contexto} placas={placas} />
}
