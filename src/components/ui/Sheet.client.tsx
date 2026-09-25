'use client'

import { DialogoBase, type DialogoBaseProps } from './DialogoBase.client'

type SheetProps = DialogoBaseProps & {
  /** `derecha`: panel lateral (filtros en desktop). `abajo`: hoja inferior (filtros en mobile).
   * `completo`: pantalla completa (menú mobile). */
  lado?: 'derecha' | 'abajo' | 'completo'
}

/** Panel modal que entra desde un borde. Mismo comportamiento de foco y Esc que `Dialog`. */
export function Sheet({ lado = 'derecha', ...props }: SheetProps) {
  return <DialogoBase {...props} variante={lado} />
}
