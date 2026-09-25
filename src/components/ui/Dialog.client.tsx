'use client'

import { DialogoBase, type DialogoBaseProps } from './DialogoBase.client'

/** Ventana modal centrada (vista ampliada de una placa, confirmaciones). */
export function Dialog(props: DialogoBaseProps) {
  return <DialogoBase {...props} variante="modal" />
}
