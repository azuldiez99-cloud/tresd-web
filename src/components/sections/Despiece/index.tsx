import { Reveal } from '@/components/motion'
import { Container, Heading, Index, Section, Text } from '@/components/ui'
import { UI } from '@/lib/ui-strings'

import type { Bloque, ContextoSeccion } from '../types'

const ID_TITULO = 'despiece-titulo'
const T = UI.despiece

type DespieceProps = { bloque: Bloque<'despiece'>; contexto: ContextoSeccion }

/**
 * Qué necesitamos de vos (servicio de taller, D-050): a la izquierda, lo que hay que mandar,
 * numerado; a la derecha, un despiece de ejemplo como la hoja que arma un carpintero (pieza,
 * medidas, cantidad y canto, con las medidas en mono). Mobile: la lista primero y la hoja debajo.
 */
export function Despiece({ bloque }: DespieceProps) {
  const items = bloque.items ?? []
  const filas = bloque.ejemplo?.filas ?? []

  return (
    <Section tituloId={ID_TITULO} id={bloque.idAncla ?? undefined} tema={bloque.tema}>
      <Container className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-gutter">
        <div className="lg:col-span-5">
          <Reveal>
            <Heading as="h2" id={ID_TITULO}>
              {bloque.titular}
            </Heading>
            {bloque.texto && (
              <Text tamano="lead" className="mt-5 max-w-[40ch]">
                {bloque.texto}
              </Text>
            )}
          </Reveal>
          {items.length > 0 && (
            <ol className="despiece-lista">
              {items.map((item, i) => (
                <li key={item.id ?? i}>
                  <Index numero={i + 1} />
                  <div>
                    <p className="font-medium text-fg-heading">{item.titulo}</p>
                    {item.detalle && (
                      <Text tamano="small" tono="suave" className="mt-1">
                        {item.detalle}
                      </Text>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>

        {filas.length > 0 && (
          <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
            <Reveal tipo="recorte" umbral={0.2}>
              <div className="despiece-hoja">
                <table>
                  {bloque.ejemplo?.titulo && <caption>{bloque.ejemplo.titulo}</caption>}
                  <thead>
                    <tr>
                      <th scope="col">{T.pieza}</th>
                      <th scope="col">{T.medidas}</th>
                      <th scope="col">{T.cantidad}</th>
                      <th scope="col">{T.canto}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filas.map((f, i) => (
                      <tr key={f.id ?? i}>
                        <th scope="row">{f.pieza}</th>
                        <td className="despiece-medida">{f.medidas}</td>
                        <td className="despiece-medida">{f.cantidad}</td>
                        <td>{f.canto || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        )}
      </Container>
    </Section>
  )
}
