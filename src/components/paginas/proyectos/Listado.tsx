import Link from 'next/link'

import { Reveal } from '@/components/motion'
import { Container, Media, PlaceholderBadge, type RatioMedia, Section, Text } from '@/components/ui'
import { LinkBase } from '@/components/ui/LinkBase'
import { cn } from '@/lib/cn'
import { mediaDesdeCMS } from '@/lib/media'
import {
  datosProyecto,
  llevaAvisoIlustrativas,
  TIPOS_PLURAL,
  TIPOS_PROYECTO,
  tituloSinCorte,
} from '@/lib/proyectos'
import { rutaPublica } from '@/lib/rutas'
import { UI } from '@/lib/ui-strings'
import type { Proyecto } from '@/payload-types'

export type ProyectoListado = Pick<
  Proyecto,
  | 'id'
  | 'titulo'
  | 'slug'
  | 'tipo'
  | 'unidades'
  | 'alcance'
  | 'portada'
  | 'esConceptual'
  | 'esPlaceholder'
>

type Pieza = { clases: string; ratio: RatioMedia; sizes: string }

/**
 * Listado editorial (docs/06 §7): tamaños alternados y desfasados, nunca una grilla pareja. Desde
 * 1024 px: ancho + angosto más abajo, angosto + ancho; en mobile, una columna con proporciones que
 * alternan. El patrón se repite cada cuatro.
 */
const PIEZAS: Pieza[] = [
  {
    clases: 'lg:col-span-7',
    ratio: { base: '4/5', md: '3/2' },
    sizes: '(min-width: 64rem) 55vw, 100vw',
  },
  {
    clases: 'lg:col-span-4 lg:col-start-9 lg:mt-40',
    ratio: '4/5',
    sizes: '(min-width: 64rem) 30vw, 100vw',
  },
  {
    clases: 'lg:col-span-4 lg:col-start-2',
    ratio: '4/5',
    sizes: '(min-width: 64rem) 30vw, 100vw',
  },
  {
    clases: 'lg:col-span-6 lg:col-start-7 lg:mt-24',
    ratio: { base: '4/5', md: '3/2' },
    sizes: '(min-width: 64rem) 48vw, 100vw',
  },
]

type Props = {
  proyectos: ProyectoListado[]
  /** Tipo elegido en `?tipo=` (null: todos). */
  tipo: Proyecto['tipo'] | null
  ruta: string
  mostrarAvisos: boolean
  avisoIlustrativas: string
}

/**
 * Filtro por tipo + listado. El filtro son links con el estado en la URL (`?tipo=`): funciona sin
 * JS, se puede compartir y el canonical sigue siendo /proyectos (docs/06 §1.2). Solo se ofrecen los
 * tipos que tienen proyectos: ningún filtro lleva a una lista vacía.
 */
export function Listado({ proyectos, tipo, ruta, mostrarAvisos, avisoIlustrativas }: Props) {
  const tipos = TIPOS_PROYECTO.filter((t) => proyectos.some((p) => p.tipo === t.value))
  const visibles = tipo ? proyectos.filter((p) => p.tipo === tipo) : proyectos
  const opciones = [
    { valor: null, rotulo: UI.proyectos.todos, href: ruta },
    ...tipos.map((t) => ({
      valor: t.value,
      rotulo: TIPOS_PLURAL[t.value],
      href: `${ruta}?tipo=${t.value}`,
    })),
  ]

  return (
    <Section tituloId={undefined} tema="crema" className="pt-0">
      <Container>
        {tipos.length > 1 && (
          <nav aria-label={UI.proyectos.filtro}>
            <ul className="filtro">
              {opciones.map((o) => (
                <li key={o.valor ?? 'todos'}>
                  <Link
                    href={o.href}
                    scroll={false}
                    className="filtro-opcion"
                    aria-current={o.valor === tipo ? 'true' : undefined}
                  >
                    {o.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <p role="status" className="mt-6 text-medida text-fg-muted">
          {proyectos.length === 0 ? UI.proyectos.vacio : UI.proyectos.cantidad(visibles.length)}
        </p>

        <ul className="mt-10 grid gap-y-14 lg:mt-14 lg:grid-cols-12 lg:gap-x-gutter lg:gap-y-24">
          {visibles.map((p, i) => {
            const { clases, ratio, sizes } = PIEZAS[i % PIEZAS.length]!
            const portada = mediaDesdeCMS(p.portada)
            return (
              <Reveal as="li" key={p.id} umbral={0.15} className={cn('proyecto-listado', clases)}>
                <div className="proyecto-imagen-listado">
                  {portada && <Media media={portada} ratio={ratio} sizes={sizes} />}
                  {mostrarAvisos && p.esPlaceholder && <PlaceholderBadge posicion="esquina" />}
                </div>
                <p className="mt-4 text-medida text-fg-muted">{datosProyecto(p)}</p>
                <h2 className="mt-2 text-h3 text-fg-heading">
                  <LinkBase href={rutaPublica('proyectos', p.slug ?? '')} className="proyecto-link">
                    {tituloSinCorte(p.titulo)}
                  </LinkBase>
                </h2>
                {p.alcance && (
                  <Text tamano="small" tono="suave" className="mt-1">
                    {p.alcance}
                  </Text>
                )}
                {/* Honestidad visual (docs/11 §4): siempre, también con los avisos apagados. */}
                {llevaAvisoIlustrativas(p, [p.portada]) && (
                  <p className="mt-3 text-caption text-fg-muted">{avisoIlustrativas}</p>
                )}
              </Reveal>
            )
          })}
        </ul>
      </Container>
    </Section>
  )
}
