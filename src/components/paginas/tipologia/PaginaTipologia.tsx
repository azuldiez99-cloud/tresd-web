import { Fragment, type ReactNode } from 'react'

import { CtaPresupuesto } from '@/components/sections/CtaPresupuesto'
import { Experiencia } from '@/components/sections/Experiencia'
import { VistaMaterialesAdelanto } from '@/components/sections/MaterialesAdelanto'
import { MosaicoImagenes } from '@/components/sections/MosaicoImagenes'
import type { Tarjeta } from '@/components/sections/QueFabricamos'
import type { ContextoSeccion } from '@/components/sections/types'
import { Container, Heading, Section } from '@/components/ui'
import type { GuiaListado } from '@/lib/queries/guias'
import { resolverCta } from '@/lib/links'
import { mediaDesdeCMS, type MediaData } from '@/lib/media'
import { alternarFondos, type Fondo } from '@/lib/ritmo'
import { rutaPublica } from '@/lib/rutas'
import type { Miga } from '@/lib/seo/schemas'
import type { Ajuste, Materiale, Proyecto, Tipologia } from '@/payload-types'

import { ListaGuias } from '../guias/ListaGuias'
import { Encabezado } from './Encabezado'
import { Afines, Preguntas, ProcesoResumido } from './Secciones'

export type TextosPlantilla = NonNullable<Ajuste['plantillaTipologia']>

/** Link al proceso completo del home (docs/06 §5). */
export const RUTA_PROCESO = '/#proceso'

const docs = <T,>(lista: (number | T)[] | null | undefined): T[] =>
  (lista ?? []).filter((x): x is T => typeof x === 'object' && x !== null)

type Props = {
  tipologia: Tipologia
  textos: TextosPlantilla
  /** Pasos del bloque Proceso del home (títulos y frases). */
  pasos: { titulo: string; frase?: string | null }[]
  migas: Miga[]
  /** Contexto con el WhatsApp de la tipología y `?tipologia=` para el presupuesto. */
  contexto: ContextoSeccion
  /** Guías que la mencionan como relacionada (Paso 5.4). */
  guias?: GuiaListado[]
}

/**
 * Página de tipología (docs/06 §5): encabezado → galería → materiales sugeridos → proceso resumido →
 * proyectos relacionados → preguntas frecuentes → guías → tipologías afines → llamado final. Una sección
 * sin contenido no se muestra, y los fondos se reparten para que nunca queden dos iguales seguidos.
 */
export function PaginaTipologia({
  tipologia: t,
  textos,
  pasos,
  migas,
  contexto,
  guias = [],
}: Props) {
  const galeria = docs(t.galeria)
    .map(mediaDesdeCMS)
    .filter((m): m is MediaData => m !== null)
  const placas = docs<Materiale>(t.materialesSugeridos)
  const proyectos = docs<Proyecto>(t.proyectosRelacionados)
  const preguntas = t.preguntasFrecuentes ?? []
  const afines: Tarjeta[] = docs<Tipologia>(t.tipologiasAfines).map((a) => ({
    id: a.id,
    nombre: a.nombre,
    href: rutaPublica('tipologias', a.slug),
    imagen: mediaDesdeCMS(a.imagenPortada),
  }))
  const cta = resolverCta(t.cta, contexto.whatsapp, contexto.parametrosPresupuesto)
  const avisos = contexto.mostrarAvisos

  // Cada sección se arma con el fondo que le toca; las vacías quedan afuera antes de repartir.
  const secciones: { fondo: Fondo | 'auto'; render: (tema: Fondo) => ReactNode }[] = [
    {
      fondo: 'crema',
      render: (tema) => (
        <Encabezado
          titulo={t.titular || t.nombre}
          resumen={t.resumen ?? null}
          imagen={mediaDesdeCMS(t.imagenPortada)}
          cta={cta}
          whatsapp={contexto.whatsapp}
          migas={migas}
          tema={tema}
          mostrarAvisos={avisos}
        />
      ),
    },
  ]
  if (galeria.length > 0)
    secciones.push({
      fondo: 'auto',
      render: (tema) => (
        <Section tituloId="galeria-titulo" tema={tema}>
          <Container>
            <Heading as="h2" id="galeria-titulo">
              {textos.tituloGaleria}
            </Heading>
            <MosaicoImagenes imagenes={galeria} mostrarAvisos={avisos} className="mt-10 lg:mt-14" />
          </Container>
        </Section>
      ),
    })
  if (placas.length > 0)
    secciones.push({
      fondo: 'auto',
      render: (tema) => (
        <VistaMaterialesAdelanto
          placas={placas}
          contexto={contexto}
          bloque={{
            blockType: 'materialesAdelanto',
            tema,
            titular: textos.tituloMateriales,
            seleccion: 'manual',
            cta: {
              label: textos.linkMateriales,
              accion: 'link',
              variante: 'secundario',
              link: { tipo: 'ruta', ruta: '/materiales' },
            },
          }}
        />
      ),
    })
  if (pasos.length > 0)
    secciones.push({
      fondo: 'auto',
      render: (tema) => (
        <ProcesoResumido
          id="proceso-resumen-titulo"
          titulo={textos.tituloProceso}
          tema={tema}
          pasos={pasos}
          link={{ label: textos.linkProceso, href: RUTA_PROCESO }}
        />
      ),
    })
  if (proyectos.length > 0)
    secciones.push({
      fondo: 'carbon',
      render: (tema) => (
        <Experiencia
          contexto={contexto}
          bloque={{ blockType: 'experiencia', tema, titular: textos.tituloProyectos, proyectos }}
        />
      ),
    })
  if (preguntas.length > 0)
    secciones.push({
      fondo: 'auto',
      render: (tema) => (
        <Preguntas
          id="preguntas-titulo"
          titulo={textos.tituloPreguntas}
          tema={tema}
          preguntas={preguntas}
        />
      ),
    })
  if (guias.length > 0)
    secciones.push({
      fondo: 'auto',
      render: (tema) => (
        <Section tituloId="guias-titulo" tema={tema}>
          <Container>
            <Heading as="h2" id="guias-titulo">
              {textos.tituloGuias}
            </Heading>
            <ListaGuias
              guias={guias}
              variante="compacta"
              nivel="h3"
              mostrarAvisos={avisos}
              className="mt-10"
            />
          </Container>
        </Section>
      ),
    })
  if (afines.length > 0)
    secciones.push({
      fondo: 'auto',
      render: (tema) => (
        <Afines
          id="afines-titulo"
          titulo={textos.tituloAfines}
          tema={tema}
          tarjetas={afines}
          mostrarAvisos={avisos}
        />
      ),
    })
  secciones.push({
    fondo: 'cobre',
    render: (tema) => (
      <CtaPresupuesto
        contexto={contexto}
        bloque={{
          blockType: 'ctaPresupuesto',
          tema,
          titular: textos.tituloCierre,
          ctaPrimario: t.cta,
          mostrarWhatsApp: true,
        }}
      />
    ),
  })

  const fondos = alternarFondos(secciones.map((s) => s.fondo))
  return (
    <>
      {secciones.map((s, i) => (
        <Fragment key={i}>{s.render(fondos[i]!)}</Fragment>
      ))}
    </>
  )
}
