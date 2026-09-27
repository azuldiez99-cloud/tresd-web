import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

// En producción las consultas se cachean con los mismos tags que invalida cada colección o global
// al guardarse en /admin (src/hooks/revalidate.ts): un cambio se ve sin redeploy. En desarrollo se
// leen siempre de la base: el seed y los scripts escriben fuera de Next y no pueden invalidar la
// caché.
//
// La clave incluye la versión del modelo del CMS (next.config.ts): la caché de datos sobrevive a los
// builds y a los deploys, y sin esto una página nueva podía leer un global cacheado antes de que
// existiera el campo que necesita.

export const payload = () => getPayload({ config })

export function cacheado<A extends unknown[], T>(
  fn: (...args: A) => Promise<T>,
  clave: string,
  tags: string[],
): (...args: A) => Promise<T> {
  if (process.env.NODE_ENV === 'development') return fn
  return unstable_cache(fn, [clave, process.env.VERSION_ESQUEMA_CMS ?? ''], { tags })
}
