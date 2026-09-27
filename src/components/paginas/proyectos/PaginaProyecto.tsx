import { Fragment, type ReactNode } from 'react'

import { ParallaxMedia, Reveal } from '@/components/motion'
import { CtaPresupuesto } from '@/components/sections/CtaPresupuesto'
import { datosFicha } from '@/components/sections/ProyectoDestacado'
import { RenderBlocks } from '@/components/sections/RenderBlocks'
import type { ContextoSeccion } from '@/components/sections/types'
import { Container, Heading, Media, PlaceholderBadge, Section, Text } from '@/components/ui'
import { LinkBase } from '@/components/ui/LinkBase'
import { TextLink } from '@/components/ui/TextLink'
import { mediaDesdeCMS } from '@/lib/media'
import {
  datosProyecto,
  llevaAvisoIlustrativas,
  rotuloAmbiente,
  tituloSinCorte,
} from '@/lib/proyectos'
import { alternarFondos, type Fondo } from '@/lib/ritmo'
import { rutaPublica } from '@/lib/rutas'
import type { Miga } from '@/lib/seo/schemas'
import { UI } from '@/lib/ui-strings'
import type { Ajuste, Materiale, Media as MediaDoc, Proyecto, Tipologia } from '@/payload-types'

import { Migas } from '../Migas'
import { GaleriaProyecto, type ImagenGaleria } from './GaleriaProyecto.client'
import type { ProyectoListado } from './Listado'

export type TextosProyecto = NonNullable<Ajuste['plantillaProyecto']>

/** Formulario de obra de /constructoras: el cierre de un proyecto de múltiples unidades. */
export const RUTA_COTIZAR_OBRA = '/constructoras#cotizar'

const docs = <T,>(lista: (number | T)[] | null | undefined): T[] =>
  (lista ?? []).filter((x): x is T => typeof x === 'object' && x !== null)

/** Varios links en una fila de la ficha: "Cocinas, Placares y Oficinas". */
function Enlaces({ items }: { items: { nombre: string; href: string }[] }) {
  return (
    <>
      {items.map((item, i) => (
        <Fragment key={item.href}>
          {i > 0 && (i === items.length - 1 ? ' y ' : ', ')}
          <TextLink href={item.href} className="area-tactil">
            {item.nombre}
          </TextLink>
        </Fragment>
      ))}
    </>
  )
}

type Props = {
  proyecto: Proyecto
  textos: TextosProyecto
  migas: Miga[]
  contexto: ContextoSeccion
  siguiente: ProyectoListado | null
}

/**
 * Página de proyecto (docs/06 §7): H1 y apertura a pantalla completa → ficha P-SHEET → relato
 * (bloques del CMS) → galería por ambiente con visor → proyecto siguiente → llamado final. Si las
 * imágenes no son fotos de la obra, el aviso va pegado a la apertura y dentro de la galería
 * (docs/11 §4). Los proyectos de varias unidades cierran en el formulario de obra.
 */
export function PaginaProyecto({ proyecto: p, textos, migas, contexto, siguiente }: Props) {
  const portadaDoc = typeof p.portada === 'object' ? p.portada : null
  const portada = mediaDesdeCMS(portadaDoc)
  const galeriaDocs = (p.galeria ?? []).filter(
    (g): g is typeof g & { imagen: MediaDoc } => typeof g.imagen === 'object' && g.imagen !== null,
  )
  const galeria: ImagenGaleria[] = galeriaDocs.flatMap((g) => {
    const media = mediaDesdeCMS(g.imagen)
    return media
      ? [{ media, ambiente: rotuloAmbiente(g.ambiente), epigrafe: g.caption ?? null }]
      : []
  })
  const aviso = llevaAvisoIlustrativas(p, [portadaDoc, ...galeriaDocs.map((g) => g.imagen)])
    ? contexto.avisoIlustrativas
    : null
  const avisos = contexto.mostrarAvisos

  const muebles = docs<Tipologia>(p.tipologias).map((t) => ({
    nombre: t.nombre,
    href: rutaPublica('tipologias', t.slug),
  }))
  const placas = docs<Materiale>(p.materiales).map((m) => ({
    nombre: m.nombre,
    href: rutaPublica('materiales', m.slug),
  }))
  const ficha: [string, ReactNode][] = datosFicha(p)
  if (muebles.length) ficha.push([UI.proyecto.muebles, <Enlaces key="m" items={muebles} />])
  if (placas.length) ficha.push([UI.proyecto.materiales, <Enlaces key="p" items={placas} />])

  const esObra = p.tipo === 'multi-unidad'
  const siguientePortada = siguiente ? mediaDesdeCMS(siguiente.portada) : null
  const relato = (p.contenido ?? []).filter((b) => !b.oculto)

  const secciones: { fondo: Fondo | 'auto'; render: (tema: Fondo) => ReactNode }[] = [
    {
      fondo: 'crema',
      render: (tema) => (
        <Section tituloId="proyecto-titulo" tema={tema}>
          <Container>
            <Migas migas={migas} />
            <p className="mt-8 text-medida text-fg-muted">{datosProyecto(p)}</p>
            <Heading as="h1" id="proyecto-titulo" tamano="h1" className="mt-3 max-w-[18ch]">
              {tituloSinCorte(p.titulo)}
            </Heading>
          </Container>
          {portada && (
            <figure className="mt-10 lg:mt-14">
              <ParallaxMedia
                media={portada}
                ratio={{ base: '4/5', md: '3/2', lg: '21/9' }}
                sizes="100vw"
                priority
                mostrarAviso={avisos}
              />
              {aviso && (
                <Container as="figcaption" className="mt-3 text-caption text-fg-muted">
                  {aviso}
                </Container>
              )}
            </figure>
          )}
          <Container className="mt-12 grid gap-y-10 lg:mt-16 lg:grid-cols-12 lg:gap-x-gutter">
            {p.resumen && (
              <Reveal className="lg:col-span-6">
                <Text tamano="lead" className="max-w-[48ch]">
                  {p.resumen}
                </Text>
              </Reveal>
            )}
            {ficha.length > 0 && (
              <Reveal orden={1} className="lg:col-span-5 lg:col-start-8">
                <dl className="ficha-datos ficha-proyecto text-medida">
                  {ficha.map(([rotulo, valor]) => (
                    <div key={rotulo}>
                      <dt>{rotulo}</dt>
                      <dd>{valor}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            )}
          </Container>
        </Section>
      ),
    },
    ...relato.map((bloque) => ({
      fondo: (bloque.tema ?? 'crema') as Fondo,
      render: () => <RenderBlocks bloques={[bloque]} contexto={contexto} />,
    })),
  ]

  if (galeria.length > 0)
    secciones.push({
      fondo: 'auto',
      render: (tema) => (
        <Section tituloId="galeria-proyecto-titulo" tema={tema}>
          <Container>
            <Heading as="h2" id="galeria-proyecto-titulo">
              {textos.tituloGaleria}
            </Heading>
            {aviso && <p className="mt-4 text-caption text-fg-muted">{aviso}</p>}
            <div className="mt-10 lg:mt-14">
              <GaleriaProyecto
                imagenes={galeria}
                titulo={`${textos.tituloGaleria} · ${p.titulo}`}
                aviso={aviso}
                mostrarAvisos={avisos}
              />
            </div>
          </Container>
        </Section>
      ),
    })

  if (siguiente)
    secciones.push({
      fondo: 'auto',
      render: (tema) => (
        <Section tituloId="siguiente-titulo" tema={tema} espaciado="galeria">
          <Container>
            <h2 id="siguiente-titulo" className="text-medida text-fg-muted uppercase">
              {textos.rotuloSiguiente}
            </h2>
            <div className="proyecto-siguiente mt-6 grid gap-y-6 lg:grid-cols-12 lg:items-end lg:gap-x-gutter">
              <div className="proyecto-imagen-listado lg:col-span-8">
                {siguientePortada && (
                  <Media
                    media={siguientePortada}
                    ratio={{ base: '3/2', lg: '21/9' }}
                    sizes="(min-width: 64rem) 62vw, 100vw"
                  />
                )}
                {avisos && siguiente.esPlaceholder && <PlaceholderBadge posicion="esquina" />}
              </div>
              <div className="lg:col-span-4">
                <p className="text-medida text-fg-muted">{datosProyecto(siguiente)}</p>
                <p className="mt-2 text-h2 text-fg-heading">
                  <LinkBase
                    href={rutaPublica('proyectos', siguiente.slug ?? '')}
                    className="proyecto-link"
                  >
                    {tituloSinCorte(siguiente.titulo)}
                    <span aria-hidden="true"> →</span>
                  </LinkBase>
                </p>
              </div>
            </div>
          </Container>
        </Section>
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
          titular: esObra ? textos.tituloCierreObra : textos.tituloCierre,
          ctaPrimario: esObra
            ? {
                label: textos.ctaCierreObra,
                accion: 'link',
                link: { tipo: 'ruta', ruta: RUTA_COTIZAR_OBRA },
              }
            : { label: textos.ctaCierre, accion: 'presupuesto' },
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
