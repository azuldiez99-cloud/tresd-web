import type { Metadata } from 'next'

import { LandingServicio, metadataDeLanding } from '@/components/paginas/LandingServicio'

/** El servicio de taller es la página del CMS con este slug (Paso 5.7, D-050). */
const SLUG = 'servicio-de-taller'

export const generateMetadata = (): Promise<Metadata> => metadataDeLanding(SLUG)

/** Corte, pegado de canto, CNC y perforado para carpinteros y profesionales, y el formulario #pedir. */
export default function ServicioDeTaller() {
  return <LandingServicio slug={SLUG} mensajeWhatsApp="taller" />
}
