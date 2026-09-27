import type { Metadata } from 'next'

import { LandingServicio, metadataDeLanding } from '@/components/paginas/LandingServicio'

/** La landing para estudios es la página del CMS con este slug (Paso 5.6, D-020, D-044). */
const SLUG = 'arquitectos'

export const generateMetadata = (): Promise<Metadata> => metadataDeLanding(SLUG)

/** Arquitectos y estudios: el detalle resuelto en taller, render, placas y herrajes, y la consulta. */
export default function Arquitectos() {
  return <LandingServicio slug={SLUG} />
}
