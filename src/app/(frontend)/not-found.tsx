import Link from 'next/link'

import { BotonCta } from '@/components/layout/BotonCta.client'
import { ATRIBUTO_LLAMADO_FINAL } from '@/components/layout/llamadoFinal'
import { Container, Heading, Section, Text } from '@/components/ui'
import { resolverCta } from '@/lib/links'
import { getAjustes } from '@/lib/queries/globales'
import { getPagina, getTipologias } from '@/lib/queries/paginas'
import { rutaPublica } from '@/lib/rutas'

/** Páginas del CMS que se ofrecen además de las tipologías (su título es el texto del link). */
const PAGINAS = ['proyectos', 'materiales', 'contacto']

/**
 * 404 (docs/06 §13, docs/08 §1): status 404 real, titular humano, el pedido de presupuesto, las
 * tipologías y las páginas principales. Todo desde el CMS: se arma solo si cambian los nombres.
 */
export default async function NoEncontrada() {
  const [ajustes, tipologias, ...paginas] = await Promise.all([
    getAjustes(),
    getTipologias(),
    ...PAGINAS.map((slug) => getPagina(slug)),
  ])
  const t = ajustes.pagina404
  // El origen del pedido es el link roto (BotonCta lo agrega): sirve para encontrarlo.
  const cta = t?.ctaPresupuesto
    ? resolverCta({ label: t.ctaPresupuesto, accion: 'presupuesto' }, null)
    : null
  const links = [
    ...tipologias.map((x) => ({ nombre: x.nombre, href: rutaPublica('tipologias', x.slug) })),
    ...paginas.flatMap((p) =>
      p ? [{ nombre: p.titulo, href: rutaPublica('paginas', p.slug) }] : [],
    ),
  ]

  return (
    <Section tituloId="no-encontrada-titulo" tema="crema" espaciado="respiro">
      <Container className="grid gap-y-14 lg:grid-cols-12 lg:gap-x-gutter">
        <div {...{ [ATRIBUTO_LLAMADO_FINAL]: '' }} className="lg:col-span-7">
          <Heading as="h1" id="no-encontrada-titulo" tamano="h1" className="max-w-[18ch]">
            {t?.titular}
          </Heading>
          {t?.texto && (
            <Text tamano="lead" className="mt-6 max-w-[44ch]">
              {t.texto}
            </Text>
          )}
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            {cta && <BotonCta cta={cta} />}
            {t?.ctaInicio && (
              <Link href="/" className="link area-tactil">
                {t.ctaInicio}
              </Link>
            )}
          </div>
        </div>
        {links.length > 0 && (
          <nav aria-labelledby="no-encontrada-links" className="lg:col-span-4 lg:col-start-9">
            <h2 id="no-encontrada-links" className="text-medida text-fg-muted uppercase">
              {t?.tituloLinks}
            </h2>
            <ul className="mt-4 border-t border-border">
              {links.map((l) => (
                <li key={l.href} className="border-b border-border">
                  <Link href={l.href} className="enlace-lista">
                    {l.nombre}
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </Container>
    </Section>
  )
}
