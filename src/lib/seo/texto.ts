/** Corta en un límite de palabra y marca el corte con "…"; nunca deja una palabra a medias. */
export function recortar(texto: string, maximo: number): string {
  if (texto.length <= maximo) return texto
  const corte = texto.slice(0, maximo - 1)
  const espacio = corte.lastIndexOf(' ')
  return `${(espacio > 0 ? corte.slice(0, espacio) : corte).replace(/[\s,.;:]+$/, '')}…`
}
