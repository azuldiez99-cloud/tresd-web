import { getEnv } from '@/lib/env'

/** Origen del sitio sin barra final (https://dominio). */
export const urlDelSitio = (): string => getEnv().NEXT_PUBLIC_SITE_URL.replace(/\/+$/, '')

/** URL absoluta de una ruta o de una URL relativa del CMS. Sin barra final salvo en la raíz. */
export function absolutizar(base: string, ruta: string): string {
  const url = new URL(ruta, `${base}/`)
  if (url.pathname.length > 1) url.pathname = url.pathname.replace(/\/+$/, '')
  return url.href
}

export const urlAbsoluta = (ruta: string): string => absolutizar(urlDelSitio(), ruta)

/** Solo producción con el dominio final se indexa (INDEXAR_SITIO, docs/08 §1). */
export const sitioIndexable = (): boolean => getEnv().INDEXAR_SITIO
