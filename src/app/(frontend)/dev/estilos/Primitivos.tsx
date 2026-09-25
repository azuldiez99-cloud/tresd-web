import config from '@payload-config'
import { getPayload } from 'payload'
import type { ReactNode } from 'react'

import {
  Button,
  Container,
  Eyebrow,
  Heading,
  Index,
  Media,
  PlaceholderBadge,
  RichText,
  Section,
  Text,
  TextLink,
  VisuallyHidden,
} from '@/components/ui'
import { TEMAS } from '@/lib/design/contrast'
import { mediaDesdeCMS, type MediaData } from '@/lib/media'

import { DemoDialogos } from './DemoDialogos.client'
import { DEMO_RICH_TEXT } from './demoRichText'

// Sección "Primitivos" de la guía interna (Paso 1.5): cada componente de src/components/ui con
// sus variantes. Las imágenes son las de ejemplo del seed (pnpm seed).

export async function imagenesDeEjemplo(): Promise<MediaData[]> {
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'media',
      where: { mimeType: { like: 'image/' } },
      sort: 'filename',
      limit: 40,
      depth: 0,
    })
    return docs.map(mediaDesdeCMS).filter((m): m is MediaData => m !== null)
  } catch {
    return []
  }
}

export function Muestra({
  nombre,
  uso,
  children,
}: {
  nombre: string
  uso: string
  children: ReactNode
}) {
  return (
    <div className="grid gap-6 border-t border-border py-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h3 className="text-h4">{nombre}</h3>
        <p className="mt-2 text-small text-fg-muted">{uso}</p>
      </div>
      <div className="min-w-0 lg:col-span-8">{children}</div>
    </div>
  )
}

export async function Primitivos() {
  const imagenes = await imagenesDeEjemplo()
  const horizontal = imagenes.find((m) => m.width && m.height && m.width > m.height)
  const vertical = imagenes.find((m) => m.width && m.height && m.width < m.height) ?? horizontal

  return (
    <section aria-labelledby="primitivos" className="mt-24 border-t border-border pt-12">
      <h2 id="primitivos" className="text-h2">
        Primitivos
      </h2>
      <p className="mt-2 max-w-measure text-small text-fg-muted">
        <code className="text-medida">src/components/ui</code> (docs/04 §5.2). Reciben datos ya
        resueltos: no consultan el CMS. Todos usan los tokens del tema en el que están.
      </p>

      <div className="mt-8">
        <Muestra
          nombre="Heading"
          uso="as = nivel semántico · tamano = estilo. Un h1 por página; sin saltar niveles."
        >
          <div className="space-y-4">
            <Heading as="h4" tamano="h2">
              as=&quot;h4&quot; tamano=&quot;h2&quot;
            </Heading>
            <Heading as="h4">as=&quot;h4&quot; (tamaño por defecto)</Heading>
          </div>
        </Muestra>

        <Muestra
          nombre="Text"
          uso="tamano: lead · body · small · caption · medida. tono: normal · suave · titulo."
        >
          <div className="space-y-3">
            <Text tamano="lead">Lead: la bajada debajo de un título.</Text>
            <Text medida>
              Body con medida (68ch): cocinas, placares y dormitorios para casas, departamentos y
              edificios, con taller propio y un solo responsable de principio a fin.
            </Text>
            <Text tamano="small" tono="suave">
              Small suave: información secundaria.
            </Text>
            <Text tamano="medida">1830 × 2600 mm · 18 mm</Text>
          </div>
        </Muestra>

        <Muestra
          nombre="Eyebrow · Index"
          uso="Mono en mayúsculas. tono acento = el detalle de cobre de la sección (accent-text, AA en cada tema)."
        >
          <div className="grid gap-px sm:grid-cols-5">
            {TEMAS.map((tema) => (
              <div key={tema} data-theme={tema} className="p-4">
                <Eyebrow tono="acento">{tema}</Eyebrow>
                <p className="mt-2 flex gap-3">
                  <Index numero={1} decorativo={false} />
                  <Index numero={2} total={5} tono="suave" decorativo={false} />
                </p>
              </div>
            ))}
          </div>
        </Muestra>

        <Muestra
          nombre="Button"
          uso="Con href → link (next/link si es interno); sin href → <button type=button>. anchoCompleto: 100 % en mobile."
        >
          <div className="flex flex-wrap items-center gap-6">
            <Button href="#primitivos" flecha>
              Pedí tu presupuesto
            </Button>
            <Button href="#primitivos" variante="secundario">
              Mirá los proyectos
            </Button>
            <Button variante="secundario">Acción (button)</Button>
            <Button href="https://example.com" nuevaPestana variante="secundario">
              Externo en pestaña nueva
            </Button>
          </div>
          <div className="max-w-sm mt-6 sm:max-w-none">
            <Button href="#primitivos" anchoCompleto>
              Ancho completo en mobile
            </Button>
          </div>
        </Muestra>

        <Muestra
          nombre="TextLink"
          uso="Interno con next/link; externo con rel=noopener y aviso para lectores de pantalla; tel/mailto como <a>."
        >
          <Text>
            <TextLink href="#primitivos">Link interno</TextLink>,{' '}
            <TextLink href="https://example.com" nuevaPestana>
              externo
            </TextLink>{' '}
            y <TextLink href="tel:+540000000000">teléfono</TextLink>.
          </Text>
        </Muestra>

        <Muestra
          nombre="Section · Container"
          uso="Section: tema, aire vertical (normal · respiro · galeria) y aria-labelledby. Container: ancho de grilla o de lectura."
        >
          <Section tituloId="demo-seccion" tema="lino" espaciado="galeria">
            <Container ancho="texto">
              <Eyebrow>Section tema=lino · espaciado=galeria</Eyebrow>
              <Heading as="h4" id="demo-seccion" className="mt-2">
                Container ancho=&quot;texto&quot;
              </Heading>
              <Text className="mt-2">
                La sección pinta el fondo de borde a borde; el contenedor centra y aplica los
                márgenes de la grilla.
              </Text>
            </Container>
          </Section>
        </Muestra>

        <Muestra
          nombre="Media"
          uso="sizes obligatorio. ratio fijo (recorte con punto focal) o por breakpoint; sin ratio, proporción natural. Marca Ejemplo si esPlaceholder."
        >
          {horizontal && vertical ? (
            <div className="grid gap-gutter md:grid-cols-3">
              <figure className="md:col-span-2">
                <Media
                  media={horizontal}
                  ratio={{ base: '4/5', md: '16/9' }}
                  sizes="(min-width: 64rem) 45vw, (min-width: 48rem) 60vw, 100vw"
                  mostrarAviso
                />
                <Text as="figcaption" tamano="medida" tono="suave" className="mt-2">
                  ratio 4/5 → 16/9 desde md
                </Text>
              </figure>
              <figure>
                <Media
                  media={vertical}
                  sizes="(min-width: 64rem) 22vw, (min-width: 48rem) 30vw, 100vw"
                />
                <Text as="figcaption" tamano="medida" tono="suave" className="mt-2">
                  proporción natural · sin marca
                </Text>
              </figure>
            </div>
          ) : (
            <Text tono="suave">
              No hay imágenes en la biblioteca: corré <code className="text-medida">pnpm seed</code>
              .
            </Text>
          )}
        </Muestra>

        <Muestra
          nombre="RichText"
          uso="Lexical → primitivos. nivelBase=h3 dentro de secciones que ya tienen H2. Párrafos vacíos no se renderizan."
        >
          <RichText data={DEMO_RICH_TEXT} nivelBase="h3" />
        </Muestra>

        <Muestra
          nombre="Dialog · Sheet"
          uso="<dialog> nativo: foco atrapado, Esc, clic afuera, foco de vuelta al disparador, fondo sin scroll."
        >
          <DemoDialogos />
        </Muestra>

        <Muestra
          nombre="PlaceholderBadge · VisuallyHidden"
          uso="Marca de dato de ejemplo (esquina sobre imagen o en línea). Texto solo para lectores de pantalla."
        >
          <Text>
            Teléfono de ejemplo <PlaceholderBadge />
            <VisuallyHidden> (este texto no se ve)</VisuallyHidden>
          </Text>
        </Muestra>
      </div>
    </section>
  )
}
