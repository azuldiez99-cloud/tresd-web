import { Heading, Section } from '@/components/ui'
import { mediaDesdeCMS } from '@/lib/media'

import type { Bloque, ContextoSeccion } from '../types'
import { type Paso, Recorrido } from './Recorrido.client'

const ID_TITULO = 'proceso-titulo'

type ProcesoProps = { bloque: Bloque<'proceso'>; contexto: ContextoSeccion }

/** Proceso (docs/06 §4.8): qué pasa después de consultar, del primer contacto a la entrega. */
export function Proceso({ bloque, contexto }: ProcesoProps) {
  const pasos: Paso[] = (bloque.pasos ?? []).map((p, i) => ({
    id: p.id ?? String(i),
    titulo: p.titulo,
    frase: p.frase ?? null,
    imagen: mediaDesdeCMS(p.imagen),
  }))
  if (pasos.length === 0) return null

  return (
    <Section tituloId={ID_TITULO} id={bloque.idAncla ?? undefined} tema={bloque.tema}>
      <Recorrido
        pasos={pasos}
        mostrarAvisos={contexto.mostrarAvisos}
        encabezado={
          <Heading as="h2" id={ID_TITULO}>
            {bloque.titular}
          </Heading>
        }
      />
    </Section>
  )
}
