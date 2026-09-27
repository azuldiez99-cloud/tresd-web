'use client'

import Link from 'next/link'
import { useEffect } from 'react'

import { Container, Heading, Section, Text } from '@/components/ui'
import { UI } from '@/lib/ui-strings'

/**
 * Error inesperado en una página (docs/04 §10): mensaje humano, reintentar y la salida a contacto.
 * No lee el CMS (puede ser lo que falló); header y footer siguen en pie desde el layout.
 */
export default function ErrorDePagina({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Solo el identificador: nada de datos de la persona en los logs.
    console.error('Error de página', error.digest ?? error.message)
  }, [error])

  return (
    <Section tituloId="error-titulo" tema="crema" espaciado="respiro">
      <Container>
        <Heading as="h1" id="error-titulo" tamano="h1" className="max-w-[18ch]">
          {UI.error.titulo}
        </Heading>
        <Text tamano="lead" className="mt-6 max-w-[44ch]">
          {UI.error.texto}
        </Text>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <button type="button" className="btn btn-primary" onClick={reset}>
            {UI.error.reintentar}
          </button>
          <Link href="/contacto" className="link area-tactil">
            {UI.error.contacto}
          </Link>
        </div>
      </Container>
    </Section>
  )
}
