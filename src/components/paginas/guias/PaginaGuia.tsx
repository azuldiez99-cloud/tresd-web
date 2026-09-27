import { Fragment, type ReactNode } from 'react'

import { Reveal } from '@/components/motion'
import { Afines, Preguntas } from '@/components/paginas/tipologia/Secciones'
import { CtaPresupuesto } from '@/components/sections/CtaPresupuesto'
import type { Tarjeta } from '@/components/sections/QueFabricamos'
import type { ContextoSeccion } from '@/components/sections/types'
import {
  Container,
  formatearIndice,
  Heading,
  Media,
  PlaceholderBadge,
  RichText,
  Section,
  Text,
} from '@/components/ui'
import {
  type BloqueGuia,
  crearAnclas,
  fechaDeRevision,
  minutosDeLectura,
  titulosDeGuia,
} from '@/lib/guias'
import { mediaDesdeCMS } from '@/lib/media'
import type { GuiaListado } from '@/lib/queries/guias'
import { alternarFondos, type Fondo } from '@/lib/ritmo'
import { rutaPublica } from '@/lib/rutas'
import type { Miga } from '@/lib/seo/schemas'
import { UI } from '@/lib/ui-strings'
import type { Ajuste, Guia, Tipologia } from '@/payload-types'

import { Migas } from '../Migas'
import { ListaGuias } from './ListaGuias'

export type TextosGuia = NonNullable<Ajuste['plantillaGuia']>

type Props = {
  guia: Guia
  textos: TextosGuia
  migas: Miga[]
  contexto: ContextoSeccion
  otras: GuiaListado[]
}

/** Un bloque del cuerpo: texto, tabla de medidas (P-SHEET) o imagen con epígrafe. */
function BloqueCuerpo({
  bloque,
  anclas,
  mostrarAvisos,
}: {
  bloque: BloqueGuia
  anclas: (texto: string) => string | undefined
  mostrarAvisos: boolean
}) {
  if (bloque.blockType === 'guiaTexto')
    return <RichText data={bloque.contenido} anclas={anclas} className="texto-guia" />
  if (bloque.blockType === 'guiaMedidas')
    return (
      <figure className="tabla-medidas">
        <figcaption className="text-eyebrow text-fg-muted">{bloque.titular}</figcaption>
        <dl>
          {bloque.filas.map((f, i) => (
            <div key={f.id ?? i}>
              <dt>{f.concepto}</dt>
              <dd>{f.medida}</dd>
            </div>
          ))}
        </dl>
        {bloque.nota && (
          <Text tamano="small" tono="suave" className="mt-3">
            {bloque.nota}
          </Text>
        )}
      </figure>
    )
  const imagen = mediaDesdeCMS(bloque.imagen)
  if (!imagen) return null
  return (
    <figure>
      <Media
        media={imagen}
        ratio="3/2"
        sizes="(min-width: 64rem) 52vw, calc(100vw - 2.5rem)"
        mostrarAviso={mostrarAvisos}
      />
      {bloque.epigrafe && (
        <figcaption className="mt-3 text-caption text-fg-muted">{bloque.epigrafe}</figcaption>
      )}
    </figure>
  )
}

/**
 * Página de guía (Paso 5.4, D-043): encabezado (migas, minutos, H1, resumen) → portada → cuerpo en
 * una columna de lectura con el índice "En esta guía" fijo al costado desde 1024 px → preguntas →
 * tipologías relacionadas → otras guías → llamado final. Una sección sin contenido no se muestra y
 * los fondos se reparten para no repetir dos iguales seguidos.
 */
export function PaginaGuia({ guia: g, textos, migas, contexto, otras }: Props) {
  const avisos = contexto.mostrarAvisos
  const portada = mediaDesdeCMS(g.portada)
  const titulos = titulosDeGuia(g.contenido)
  const anclas = crearAnclas(titulos)
  const revisada = fechaDeRevision(g.fechaRevision)
  const preguntas = g.preguntasFrecuentes ?? []
  const tipologias: Tarjeta[] = (g.tipologiasRelacionadas ?? [])
    .filter((t): t is Tipologia => typeof t === 'object' && t !== null)
    .map((t) => ({
      id: t.id,
      nombre: t.nombre,
      href: rutaPublica('tipologias', t.slug),
      imagen: mediaDesdeCMS(t.imagenPortada),
    }))

  const secciones: { fondo: Fondo | 'auto'; render: (tema: Fondo) => ReactNode }[] = [
    {
      fondo: 'crema',
      render: (tema) => (
        <Section tituloId="guia-titulo" tema={tema}>
          <Container>
            <Migas migas={migas} />
            <p className="mt-8 text-medida text-fg-muted uppercase">
              {[UI.guias.rotulo, UI.guias.lectura(minutosDeLectura(g.contenido))].join(' · ')}
              {avisos && g.esPlaceholder && <PlaceholderBadge className="ml-3 align-middle" />}
            </p>
            <Heading as="h1" id="guia-titulo" tamano="h1" className="mt-3 max-w-[18ch]">
              {g.titulo}
            </Heading>
            <Text tamano="lead" className="mt-6 max-w-[52ch]">
              {g.resumen}
            </Text>
            {revisada && (
              <p className="mt-6 text-medida text-fg-muted">{UI.guias.revisada(revisada)}</p>
            )}
          </Container>

          {portada && (
            <Container className="mt-10 lg:mt-14">
              <Media
                media={portada}
                ratio={{ base: '3/2', lg: '21/9' }}
                sizes="(min-width: 90rem) 1328px, calc(100vw - 2.5rem)"
                priority
                mostrarAviso={avisos}
              />
            </Container>
          )}

          <Container className="mt-12 lg:mt-20 lg:grid lg:grid-cols-12 lg:gap-x-gutter">
            {titulos.length > 1 && (
              <nav aria-labelledby="guia-indice" className="guia-indice lg:col-span-3">
                <p id="guia-indice" className="text-eyebrow text-fg-muted">
                  {UI.guias.indice}
                </p>
                <ol>
                  {titulos.map((t, i) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`}>
                        <span aria-hidden="true" className="guia-indice-numero">
                          {formatearIndice(i + 1)}
                        </span>
                        {t.texto}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <div className="cuerpo-guia mt-12 lg:col-span-7 lg:col-start-5 lg:mt-0">
              {g.contenido.map((bloque, i) => (
                <Reveal key={bloque.id ?? i}>
                  <BloqueCuerpo bloque={bloque} anclas={anclas} mostrarAvisos={avisos} />
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      ),
    },
  ]

  if (preguntas.length > 0)
    secciones.push({
      fondo: 'auto',
      render: (tema) => (
        <Preguntas
          id="preguntas-titulo"
          titulo={UI.preguntasFrecuentes}
          tema={tema}
          preguntas={preguntas}
        />
      ),
    })
  if (tipologias.length > 0)
    secciones.push({
      fondo: 'auto',
      render: (tema) => (
        <Afines
          id="tipologias-titulo"
          titulo={textos.tituloTipologias}
          tema={tema}
          tarjetas={tipologias}
          mostrarAvisos={avisos}
        />
      ),
    })
  if (otras.length > 0)
    secciones.push({
      fondo: 'auto',
      render: (tema) => (
        <Section tituloId="otras-guias-titulo" tema={tema}>
          <Container>
            <Heading as="h2" id="otras-guias-titulo">
              {textos.tituloOtras}
            </Heading>
            <ListaGuias
              guias={otras}
              variante="compacta"
              nivel="h3"
              mostrarAvisos={avisos}
              className="mt-10"
            />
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
          titular: textos.tituloCierre,
          ctaPrimario: { label: textos.ctaCierre, accion: 'presupuesto' },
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
