import { ATRIBUTO_LLAMADO_FINAL } from '@/components/layout/llamadoFinal'
import { Container, Heading, Section, Text } from '@/components/ui'
import { rutaPublica } from '@/lib/rutas'

import type { Bloque, ContextoSeccion } from '../types'
import { type AccionFormulario, FormularioObra, type TextosFormulario } from './Formulario.client'

const ID_TITULO = 'cotizar-titulo'
/** Ancla del formulario: el CTA del header apunta acá dentro de /constructoras (docs/09 §2). */
export const ANCLA_COTIZAR = 'cotizar'
const RUTA_PRIVACIDAD = rutaPublica('paginas', 'politica-de-privacidad')

type VistaProps = {
  bloque: Bloque<'formularioObra'>
  contexto: ContextoSeccion
  tipologias: { id: number; nombre: string }[]
  textos: TextosFormulario
  origen: string
  accion: AccionFormulario
  claveTurnstile?: string | null
}

/** Formulario de obra (docs/06 §6, docs/09 §4.2): titular y texto a la izquierda, campos a la derecha. */
export function VistaFormularioObra({
  bloque,
  contexto,
  tipologias,
  textos,
  origen,
  accion,
  claveTurnstile = null,
}: VistaProps) {
  return (
    <Section
      tituloId={ID_TITULO}
      id={bloque.idAncla || ANCLA_COTIZAR}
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
          <FormularioObra
            accion={accion}
            tipologias={tipologias}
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

type Props = { bloque: Bloque<'formularioObra'>; contexto: ContextoSeccion }

/** Resuelve las tipologías (casillas "Qué lleva cada unidad") y los textos de éxito y error. */
export async function FormularioObraSeccion({ bloque, contexto }: Props) {
  // Import dinámico: RenderBlocks y las demás secciones se pueden importar sin cargar Payload.
  const [{ getTipologias }, { getAjustes }, { enviarConsultaObra }] = await Promise.all([
    import('@/lib/queries/paginas'),
    import('@/lib/queries/globales'),
    import('@/lib/forms/acciones'),
  ])
  const [tipologias, ajustes] = await Promise.all([getTipologias(), getAjustes()])
  const t = ajustes.textosFormulario
  return (
    <VistaFormularioObra
      bloque={bloque}
      contexto={contexto}
      tipologias={tipologias.map((x) => ({ id: x.id, nombre: x.nombre }))}
      textos={{ exito: t?.exito ?? '', queSigue: t?.queSigue ?? null, error: t?.error ?? null }}
      origen={contexto.ruta ?? ''}
      accion={enviarConsultaObra}
      claveTurnstile={process.env.TURNSTILE_SITE_KEY || null}
    />
  )
}
