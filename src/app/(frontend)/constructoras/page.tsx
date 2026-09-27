import type { Metadata } from 'next'

import { LandingServicio, metadataDeLanding } from '@/components/paginas/LandingServicio'

/** La landing B2B es la página del CMS con este slug (docs/06 §6, D-020). */
const SLUG = 'constructoras'

export const generateMetadata = (): Promise<Metadata> => metadataDeLanding(SLUG)

/** Constructoras y desarrolladoras: capacidad, caso, proceso de obra y el formulario #cotizar. */
export default function Constructoras() {
  return <LandingServicio slug={SLUG} />
}
