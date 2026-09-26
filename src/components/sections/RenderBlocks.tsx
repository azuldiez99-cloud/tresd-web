import { Fragment, type ReactNode } from 'react'

import { Contacto } from './Contacto'
import { CtaPresupuesto } from './CtaPresupuesto'
import { Experiencia } from './Experiencia'
import { Fabricacion } from './Fabricacion'
import { FormularioObraSeccion } from './FormularioObra'
import { Hero } from './Hero'
import { MaterialesAdelanto } from './MaterialesAdelanto'
import { Proceso } from './Proceso'
import { ProyectoDestacado } from './ProyectoDestacado'
import { QueFabricamos } from './QueFabricamos'
import { QuienesSomos } from './QuienesSomos'
import { Servicios } from './Servicios'
import type { Bloque, BloqueHome, ContextoSeccion } from './types'

type Tipo = BloqueHome['blockType']

type Renderizadores = {
  [T in Tipo]?: (bloque: Bloque<T>, contexto: ContextoSeccion) => ReactNode
}

/** blockType → sección. Cada paso de la Fase 2 suma la suya; un bloque sin sección no se muestra. */
const SECCIONES: Renderizadores = {
  hero: (bloque, contexto) => <Hero bloque={bloque} contexto={contexto} />,
  quienesSomos: (bloque, contexto) => <QuienesSomos bloque={bloque} contexto={contexto} />,
  servicios: (bloque, contexto) => <Servicios bloque={bloque} contexto={contexto} />,
  experiencia: (bloque, contexto) => <Experiencia bloque={bloque} contexto={contexto} />,
  queFabricamos: (bloque, contexto) => <QueFabricamos bloque={bloque} contexto={contexto} />,
  fabricacion: (bloque, contexto) => <Fabricacion bloque={bloque} contexto={contexto} />,
  formularioObra: (bloque, contexto) => (
    <FormularioObraSeccion bloque={bloque} contexto={contexto} />
  ),
  proceso: (bloque, contexto) => <Proceso bloque={bloque} contexto={contexto} />,
  ctaPresupuesto: (bloque, contexto) => <CtaPresupuesto bloque={bloque} contexto={contexto} />,
  contacto: (bloque, contexto) => <Contacto bloque={bloque} contexto={contexto} />,
  proyectoDestacado: (bloque, contexto) => (
    <ProyectoDestacado bloque={bloque} contexto={contexto} />
  ),
  materialesAdelanto: (bloque, contexto) => (
    <MaterialesAdelanto bloque={bloque} contexto={contexto} />
  ),
}

function renderizar<T extends Tipo>(bloque: Bloque<T>, contexto: ContextoSeccion): ReactNode {
  const seccion = SECCIONES[bloque.blockType] as
    ((b: Bloque<T>, c: ContextoSeccion) => ReactNode) | undefined
  return seccion ? seccion(bloque, contexto) : null
}

/** Secciones del CMS en el orden cargado, salvo las marcadas como ocultas (docs/05 §5). */
export function RenderBlocks({
  bloques,
  contexto,
}: {
  bloques: BloqueHome[] | null | undefined
  contexto: ContextoSeccion
}) {
  return (
    <>
      {(bloques ?? [])
        .filter((bloque) => !bloque.oculto)
        .map((bloque, i) => (
          <Fragment key={bloque.id ?? i}>{renderizar(bloque, contexto)}</Fragment>
        ))}
    </>
  )
}
