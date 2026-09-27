/**
 * Ritmo del home (docs/06 §2): nunca dos secciones seguidas con el mismo fondo. El hero cuenta como
 * "imagen" (su fondo es la foto). Las secciones ocultas no cuentan.
 */

type SeccionRitmo = { blockType: string; tema?: string | null; oculto?: boolean | null }

/** Fondo efectivo de una sección para comparar con la anterior. */
const fondo = (s: SeccionRitmo) => (s.blockType === 'hero' ? 'imagen' : (s.tema ?? ''))

/** Pares de posiciones (1, 2, …, como se ven en /admin) de secciones visibles seguidas con el mismo fondo. */
export function fondosRepetidos(secciones: SeccionRitmo[] | null | undefined): [number, number][] {
  const visibles = (secciones ?? [])
    .map((s, i) => ({ s, posicion: i + 1 }))
    .filter(({ s }) => !s.oculto)
  const repetidos: [number, number][] = []
  for (let i = 1; i < visibles.length; i++) {
    const [antes, ahora] = [visibles[i - 1]!, visibles[i]!]
    if (fondo(antes.s) && fondo(antes.s) === fondo(ahora.s))
      repetidos.push([antes.posicion, ahora.posicion])
  }
  return repetidos
}

export type Fondo = 'crema' | 'lino' | 'carbon' | 'nogal' | 'cobre'

/**
 * Fondos de una página armada por código (plantilla de tipología): las secciones con fondo propio
 * lo conservan y las demás alternan crema y lino sin repetir el de la anterior. Así, si falta una
 * sección (una tipología sin proyectos), las vecinas no quedan con el mismo fondo.
 */
export function alternarFondos(fondos: (Fondo | 'auto')[], primero: Fondo = 'crema'): Fondo[] {
  const resultado: Fondo[] = []
  fondos.forEach((f, i) => {
    if (f !== 'auto') return void resultado.push(f)
    if (i === 0) return void resultado.push(primero)
    const anterior = resultado[i - 1]
    const siguiente = fondos[i + 1]
    const opciones = (['lino', 'crema'] as const).filter((o) => o !== anterior)
    resultado.push(opciones.find((o) => o !== siguiente) ?? opciones[0]!)
  })
  return resultado
}

/** Mensaje de validación para /admin, o true si el orden respeta el ritmo. */
export function validarRitmo(secciones: SeccionRitmo[] | null | undefined): true | string {
  const repetidos = fondosRepetidos(secciones)
  if (repetidos.length === 0) return true
  const pares = repetidos.map(([a, b]) => `${a} y ${b}`).join(', ')
  return `Hay secciones seguidas con el mismo fondo (${pares}). Cambiá el fondo de una o reordenalas: el ritmo del sitio alterna fondos (docs/06 §2).`
}
