import type { CSSProperties } from 'react'

import { Media } from '@/components/ui'
import { LinkBase } from '@/components/ui/LinkBase'
import type { ChipMuestra } from '@/lib/muestrario'
import { UI } from '@/lib/ui-strings'

type Props = {
  chip: ChipMuestra
  /** Solo la copia "real" de la fila entra en el orden de tabulación; las copias del loop, no. */
  enfocable: boolean
}

/**
 * Ficha de muestra (Paso 5.2d): la foto de la placa a sangre y un rótulo en mono sobre lino con
 * "código · MODELO". Con hover o foco se levanta y el rótulo suma la línea.
 */
export function MuestraChip({ chip, enfocable }: Props) {
  const estilo = chip.color ? ({ '--muestra-color': chip.color } as CSSProperties) : undefined
  return (
    <LinkBase
      href={chip.href}
      prefetch={false}
      className="muestra-chip"
      style={estilo}
      data-chip=""
      aria-label={UI.muestrario.verPlaca(chip.modelo, chip.linea)}
      tabIndex={enfocable ? undefined : -1}
      // Las copias no se pueden arrastrar como link (el arrastre mueve la fila).
      draggable={false}
    >
      <Media
        media={{ ...chip.textura, alt: chip.modelo }}
        llenar
        sizes="(min-width: 48rem) 160px, 120px"
        mostrarAviso={false}
        className="muestra-chip-foto"
      />
      <span className="muestra-chip-rotulo" aria-hidden="true">
        <span className="block">
          {chip.codigo && `${chip.codigo} · `}
          {chip.modelo}
        </span>
        {chip.linea && (
          <span className="muestra-chip-linea">
            {UI.muestrario.linea(chip.linea)}
          </span>
        )}
      </span>
    </LinkBase>
  )
}
