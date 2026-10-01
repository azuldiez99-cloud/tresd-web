import { ATRIBUTO_LLAMADO_FINAL } from '@/components/layout/llamadoFinal'
import { Container, Heading, Section, Text } from '@/components/ui'
import { rutaPublica } from '@/lib/rutas'
import { UI } from '@/lib/ui-strings'

import type { Bloque, ContextoSeccion } from '../types'
import {
  type AccionTaller,
  FormularioTaller,
  type GrupoPlacas,
  type TextosFormulario,
} from './Formulario.client'

const ID_TITULO = 'pedir-titulo'
/** Ancla del formulario: "Enviá tu despiece", el CTA del header y la ficha de cada placa (D-050). */
export const ANCLA_PEDIR = 'pedir'
const RUTA_PRIVACIDAD = rutaPublica('paginas', 'politica-de-privacidad')

type VistaProps = {
  bloque: Bloque<'formularioTaller'>
  contexto: ContextoSeccion
  grupos: GrupoPlacas[]
  textos: TextosFormulario
  origen: string
  accion: AccionTaller
  claveTurnstile?: string | null
}

/** Formulario de taller (D-050): titular y texto a la izquierda, campos a la derecha. */
export function VistaFormularioTaller({
  bloque,
  contexto,
  grupos,
  textos,
  origen,
  accion,
  claveTurnstile = null,
}: VistaProps) {
  return (
    <Section
      tituloId={ID_TITULO}
      id={bloque.idAncla || ANCLA_PEDIR}
      tema={bloque.tema}
      className="scroll-mt-header"
    >
      <Container className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-gutter">
        <div className="lg:col-span-4">
          <Heading as="h2" id={ID_TITULO}>
            {bloque.titular}
          </Heading>
          {bloque.texto && (
            <Text tamano="lead" className="mt-5">
              {bloque.texto}
            </Text>
          )}
        </div>
        {/* El formulario es el cierre de la página: el footer no repite su llamado. */}
        <div {...{ [ATRIBUTO_LLAMADO_FINAL]: '' }} className="lg:col-span-7 lg:col-start-6">
          <FormularioTaller
            accion={accion}
            grupos={grupos}
            textos={textos}
            whatsapp={contexto.whatsapp}
            privacidad={RUTA_PRIVACIDAD}
            origen={origen}
            claveTurnstile={claveTurnstile}
          />
        </div>
      </Container>
    </Section>
  )
}

type Props = { bloque: Bloque<'formularioTaller'>; contexto: ContextoSeccion }

type Placa = { id: number; nombre: string; slug?: string | null; linea?: unknown }

/** Placas agrupadas por línea, en el orden del catálogo; las que no tienen línea, al final. */
export function agruparPlacas(placas: Placa[]): GrupoPlacas[] {
  const grupos = new Map<string, GrupoPlacas>()
  for (const p of placas) {
    const linea =
      p.linea && typeof p.linea === 'object' && 'nombre' in p.linea
        ? String(p.linea.nombre)
        : UI.formulario.otrasPlacas
    const grupo = grupos.get(linea) ?? { linea, placas: [] }
    grupo.placas.push({ id: p.id, nombre: p.nombre, slug: p.slug ?? String(p.id) })
    grupos.set(linea, grupo)
  }
  const otras = grupos.get(UI.formulario.otrasPlacas)
  grupos.delete(UI.formulario.otrasPlacas)
  return [...grupos.values(), ...(otras ? [otras] : [])]
}

/** Resuelve las placas del catálogo (el selector) y los textos de éxito y error. */
export async function FormularioTallerSeccion({ bloque, contexto }: Props) {
  // Import dinámico: RenderBlocks y las demás secciones se pueden importar sin cargar Payload.
  const [{ getPlacasParaPedido }, { getAjustes }, { enviarConsultaTaller }] = await Promise.all([
    import('@/lib/queries/materiales'),
    import('@/lib/queries/globales'),
    import('@/lib/forms/acciones'),
  ])
  const [placas, ajustes] = await Promise.all([getPlacasParaPedido(), getAjustes()])
  const t = ajustes.textosFormulario
  return (
    <VistaFormularioTaller
      bloque={bloque}
      contexto={contexto}
      grupos={agruparPlacas(placas)}
      textos={{
        exito: t?.exito ?? '',
        // Lo que sigue a un pedido de taller no es la medición del formulario general.
        queSigue: bloque.queSigue?.trim() || t?.queSigue || null,
        error: t?.error ?? null,
      }}
      origen={contexto.ruta ?? ''}
      accion={enviarConsultaTaller}
      claveTurnstile={process.env.TURNSTILE_SITE_KEY || null}
    />
  )
}
