'use client'

import { type CSSProperties, type MouseEvent, type PointerEvent, useState } from 'react'

import { EnlaceWhatsApp } from '@/components/layout/EnlaceWhatsApp'
import { Media, PlaceholderBadge, Text } from '@/components/ui'
import { TextLink } from '@/components/ui/TextLink'
import type { PlacaCatalogo } from '@/lib/catalogo'
import { UI } from '@/lib/ui-strings'

type Props = {
  placa: PlacaCatalogo
  /** wa.me con el nombre de la placa precargado (null si WhatsApp no está confirmado). */
  whatsapp: string | null
  textos: {
    ctaConsulta: string
    rotuloUsos: string
    rotuloCombinaciones: string
    ctaCorte?: string | null
  }
  mostrarAvisos: boolean
  /** Placas de "Combina con…", ya resueltas (las que no están publicadas no llegan). */
  combinaciones?: PlacaCatalogo[]
  /** URL que abre otra placa en esta misma vista (funciona también sin JS). */
  hrefPlaca?: (slug: string) => string
  onAbrir?: (e: MouseEvent<HTMLAnchorElement>, slug: string) => void
  /** Formulario del servicio de taller con esta placa elegida (D-050); null si no se ofrece. */
  hrefCorte?: string | null
}

/**
 * Textura con lupa (docs/06 §8): un clic (o Enter) acerca y el puntero elige qué parte se mira; en
 * pantallas táctiles, con la textura acercada, arrastrar la recorre. El punto se escribe como
 * variable CSS directo en el elemento: mover el mouse no re-renderiza.
 */
function Lupa({ placa }: { placa: PlacaCatalogo }) {
  const [cerca, setCerca] = useState(false)

  const mover = (e: PointerEvent<HTMLButtonElement>) => {
    if (!cerca && e.pointerType !== 'mouse') return
    const caja = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - caja.left) / caja.width) * 100
    const y = ((e.clientY - caja.top) / caja.height) * 100
    e.currentTarget.style.setProperty('--lupa-origen', `${x.toFixed(1)}% ${y.toFixed(1)}%`)
  }

  if (!placa.textura)
    return (
      <div className="lupa lupa-proxima">
        <span className="text-medida">{UI.catalogo.imagenProxima}</span>
      </div>
    )
  return (
    <button
      type="button"
      className="lupa"
      data-cerca={cerca || undefined}
      aria-pressed={cerca}
      aria-label={cerca ? UI.catalogo.alejar : UI.catalogo.acercar}
      onClick={() => setCerca((c) => !c)}
      onPointerMove={mover}
      style={placa.color ? ({ '--muestra-color': placa.color } as CSSProperties) : undefined}
    >
      <Media
        media={placa.textura}
        llenar
        sizes="(min-width: 64rem) 55vw, 100vw"
        mostrarAviso={false}
      />
    </button>
  )
}

/** Vista ampliada de una placa: textura con lupa y ficha P-SHEET con la consulta por WhatsApp. */
export function FichaPlaca({
  placa,
  whatsapp,
  textos,
  mostrarAvisos,
  combinaciones = [],
  hrefPlaca,
  onAbrir,
  hrefCorte = null,
}: Props) {
  return (
    <div className="ficha-placa">
      <div className="relative">
        <Lupa placa={placa} />
        {mostrarAvisos && placa.esPlaceholder && <PlaceholderBadge posicion="esquina" />}
      </div>
      <div>
        {(placa.linea || placa.familia) && (
          <p className="text-medida text-fg-muted">
            {[placa.linea && `${UI.catalogo.linea} ${placa.linea.nombre}`, placa.familia?.nombre]
              .filter(Boolean)
              .join(' · ')}
          </p>
        )}
        {placa.descripcion && (
          <Text tamano="lead" className="mt-3">
            {placa.descripcion}
          </Text>
        )}
        {placa.datos.length > 0 && (
          <dl className="ficha-datos text-medida">
            {placa.datos.map(([rotulo, valor]) => (
              <div key={rotulo}>
                <dt>{rotulo}</dt>
                <dd>{valor}</dd>
              </div>
            ))}
          </dl>
        )}
        {placa.usos.length > 0 && (
          <p className="mt-5 text-small">
            {textos.rotuloUsos}{' '}
            {placa.usos.map((u, i) => (
              <span key={u.href}>
                {i > 0 && (i === placa.usos.length - 1 ? ' y ' : ', ')}
                <TextLink href={u.href}>{u.nombre.toLowerCase()}</TextLink>
              </span>
            ))}
            .
          </p>
        )}
        {whatsapp && (
          <EnlaceWhatsApp href={whatsapp} label={textos.ctaConsulta} primario className="mt-8" />
        )}
        {hrefCorte && textos.ctaCorte && (
          <p className={whatsapp ? 'mt-5' : 'mt-8'}>
            <TextLink href={hrefCorte} className="font-medium">
              {textos.ctaCorte}
              <span aria-hidden="true"> →</span>
            </TextLink>
          </p>
        )}
        {hrefPlaca && combinaciones.length > 0 && (
          <div className="mt-10">
            <p id="combina-rotulo" className="text-medida text-fg-muted">
              {textos.rotuloCombinaciones}
            </p>
            <ul aria-labelledby="combina-rotulo" className="ficha-combina">
              {combinaciones.map((c) => (
                <li key={c.id}>
                  <a
                    href={hrefPlaca(c.slug)}
                    className="chip-placa"
                    onClick={(e) => onAbrir?.(e, c.slug)}
                  >
                    <span
                      className="chip-placa-muestra"
                      style={
                        c.color ? ({ '--muestra-color': c.color } as CSSProperties) : undefined
                      }
                      aria-hidden="true"
                    />
                    {c.nombre}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        {placa.ambiente && (
          <Media
            media={placa.ambiente}
            ratio="3/2"
            sizes="(min-width: 64rem) 36vw, 100vw"
            mostrarAviso={mostrarAvisos}
            className="mt-10"
          />
        )}
      </div>
    </div>
  )
}
