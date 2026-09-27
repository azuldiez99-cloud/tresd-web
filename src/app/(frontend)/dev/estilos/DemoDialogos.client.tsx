'use client'

import { useState } from 'react'

import { Button, Dialog, Sheet, Text } from '@/components/ui'

// Guía interna: abre cada variante para revisar foco, Esc y animación.

type Abierto = null | 'dialog' | 'derecha' | 'abajo' | 'completo'

const MUESTRA = 'Probá Tab (el foco no sale del panel), Esc y clic afuera.'

export function DemoDialogos() {
  const [abierto, setAbierto] = useState<Abierto>(null)
  const cerrar = () => setAbierto(null)

  return (
    <div className="flex flex-wrap gap-4">
      <Button variante="secundario" onClick={() => setAbierto('dialog')}>
        Dialog
      </Button>
      <Button variante="secundario" onClick={() => setAbierto('derecha')}>
        Sheet · derecha
      </Button>
      <Button variante="secundario" onClick={() => setAbierto('abajo')}>
        Sheet · abajo
      </Button>
      <Button variante="secundario" onClick={() => setAbierto('completo')}>
        Sheet · completo (carbón)
      </Button>

      <Dialog abierto={abierto === 'dialog'} onCerrar={cerrar} titulo="Dialog de muestra">
        <Text>{MUESTRA}</Text>
        <div className="mt-6">
          <Button onClick={cerrar}>Aceptar</Button>
        </div>
      </Dialog>
      <Sheet abierto={abierto === 'derecha'} onCerrar={cerrar} titulo="Filtros" lado="derecha">
        <Text>{MUESTRA}</Text>
      </Sheet>
      <Sheet abierto={abierto === 'abajo'} onCerrar={cerrar} titulo="Filtros" lado="abajo">
        <Text>{MUESTRA}</Text>
      </Sheet>
      <Sheet
        abierto={abierto === 'completo'}
        onCerrar={cerrar}
        titulo="Menú"
        ocultarTitulo
        lado="completo"
        tema="carbon"
      >
        <Text>{MUESTRA}</Text>
      </Sheet>
    </div>
  )
}
