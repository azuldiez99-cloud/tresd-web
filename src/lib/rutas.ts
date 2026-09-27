/** Ruta pública de cada documento (docs/06 §1). La usan la vista previa, el SEO y los links internos. */
export function rutaPublica(coleccion: string | undefined, slug: unknown): string {
  const s = typeof slug === 'string' ? slug : ''
  if (coleccion === 'tipologias') return `/muebles-a-medida/${s}`
  if (coleccion === 'proyectos') return `/proyectos/${s}`
  if (coleccion === 'guias') return `/guias/${s}`
  if (coleccion === 'paginas') return `/${s}`
  // Las placas no tienen página: se abren en la vista ampliada del catálogo (docs/06 §8).
  if (coleccion === 'materiales') return `/materiales?placa=${encodeURIComponent(s)}`
  return '/'
}

/** Links que salen del sitio (otro dominio). `tel:`, `mailto:` y anclas no cuentan como externos. */
export function esExterno(href: string): boolean {
  return /^(https?:)?\/\//i.test(href)
}

/** Links que no navegan dentro de la app: no pasan por next/link. */
export function esEsquemaEspecial(href: string): boolean {
  return /^(mailto|tel|sms):/i.test(href)
}
