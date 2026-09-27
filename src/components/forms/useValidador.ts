'use client'

import { useCallback, useRef } from 'react'

type Validadores = typeof import('@/lib/forms/validar')

/**
 * La validación de los formularios (zod) llega con import() cuando la persona empieza a usar el
 * formulario (foco, puntero o toque), no con la página (D-041). Si al enviar todavía no llegó, el
 * envío sigue y valida el servidor, como sin JavaScript.
 */
export function useValidador() {
  const validador = useRef<Validadores | null>(null)
  const precargar = useCallback(() => {
    if (validador.current) return
    void import('@/lib/forms/validar').then((m) => {
      validador.current = m
    })
  }, [])
  return { validador, precargar }
}
