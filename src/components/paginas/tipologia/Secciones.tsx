import Link from 'next/link'

import { Reveal } from '@/components/motion'
import { TarjetaTipologia, type Tarjeta } from '@/components/sections/QueFabricamos'
import { Container, formatearIndice, Heading, Section, Text } from '@/components/ui'
import type { Fondo } from '@/lib/ritmo'

type Base = { id: string; titulo: string; tema: Fondo }

/** Proceso resumido (docs/06 §5): los pasos del home en una fila, sin imágenes, y el link al completo. */
export function ProcesoResumido({
  id,
  titulo,
  tema,
  pasos,
  link,
}: Base & {
  pasos: { titulo: string; frase?: string | null }[]
  link: { label: string; href: string }
}) {
  return (
    <Section tituloId={id} tema={tema}>
      <Container>
        <Heading as="h2" id={id}>
          {titulo}
        </Heading>
        <Reveal as="ol" escalonado className="proceso-resumen">
          {pasos.map((paso, i) => (
            <li key={paso.titulo}>
              <span aria-hidden="true" className="proceso-resumen-numero">
                {formatearIndice(i + 1)}
              </span>
              <Heading as="h3" tamano="h4" className="mt-3">
                {paso.titulo}
              </Heading>
              {paso.frase && (
                <Text tamano="small" tono="suave" className="mt-1">
                  {paso.frase}
                </Text>
              )}
            </li>
          ))}
        </Reveal>
        <Link href={link.href} className="link area-tactil mt-10 inline-block">
          {link.label}
          <span aria-hidden="true"> →</span>
        </Link>
      </Container>
    </Section>
  )
}

/**
 * Preguntas frecuentes (docs/06 §5): acordeón con <details> nativo (teclado y lector de pantalla
 * sin JS). Solo preguntas reales; el FAQPage lo agrega la página.
 */
export function Preguntas({
  id,
  titulo,
  tema,
  preguntas,
}: Base & { preguntas: { id?: string | null; pregunta: string; respuesta: string }[] }) {
  return (
    <Section tituloId={id} tema={tema}>
      <Container className="lg:grid lg:grid-cols-12 lg:gap-x-gutter">
        <Heading as="h2" id={id} className="lg:col-span-4">
          {titulo}
        </Heading>
        <div className="preguntas mt-8 lg:col-span-7 lg:col-start-6 lg:mt-0">
          {preguntas.map((p, i) => (
            <details key={p.id ?? i} className="pregunta">
              <summary>
                <Heading as="h3" tamano="h4" className="pregunta-texto">
                  {p.pregunta}
                </Heading>
                <span aria-hidden="true" className="pregunta-marca" />
              </summary>
              <Text className="max-w-[60ch] pb-6 whitespace-pre-line">{p.respuesta}</Text>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  )
}

/** Tipologías afines (docs/06 §1.5): dos links con foto, al pie. */
export function Afines({
  id,
  titulo,
  tema,
  tarjetas,
  mostrarAvisos,
}: Base & { tarjetas: Tarjeta[]; mostrarAvisos: boolean }) {
  return (
    <Section tituloId={id} tema={tema}>
      <Container>
        <Heading as="h2" id={id}>
          {titulo}
        </Heading>
        <ul className="mt-10 grid gap-x-gutter gap-y-10 md:grid-cols-2">
          {tarjetas.map((t) => (
            <li key={t.id}>
              <TarjetaTipologia
                tarjeta={t}
                ratio="3/2"
                sizes="(min-width: 48rem) 45vw, 100vw"
                aviso={mostrarAvisos}
              />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
