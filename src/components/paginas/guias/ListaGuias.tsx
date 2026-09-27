import { Reveal } from '@/components/motion'
import { formatearIndice, Media, PlaceholderBadge, Text } from '@/components/ui'
import { LinkBase } from '@/components/ui/LinkBase'
import { cn } from '@/lib/cn'
import { minutosDeLectura } from '@/lib/guias'
import { mediaDesdeCMS } from '@/lib/media'
import type { GuiaListado } from '@/lib/queries/guias'
import { rutaPublica } from '@/lib/rutas'
import { UI } from '@/lib/ui-strings'

type Props = {
  guias: GuiaListado[]
  /**
   * `indice`: el listado de /guias (P-INDEX a gran escala, con portada). `compacta`: número, título
   * y minutos, en columnas (página de una tipología y "Otras guías").
   */
  variante: 'indice' | 'compacta'
  /** Nivel de los títulos: h2 en /guias (bajo el H1), h3 dentro de una sección con su H2. */
  nivel: 'h2' | 'h3'
  mostrarAvisos: boolean
  className?: string
}

/**
 * Lista numerada de guías (docs/02 P-INDEX): número en mono, título en la serif y los minutos de
 * lectura. Toda la fila es el link del título; la portada es decorativa (el título ya dice adónde
 * lleva). Sin tarjetas: filas separadas por una línea fina.
 */
export function ListaGuias({ guias, variante, nivel: Titulo, mostrarAvisos, className }: Props) {
  const indice = variante === 'indice'
  return (
    <ol className={cn(indice ? 'lista-guias' : 'lista-guias-compacta', className)}>
      {guias.map((g, i) => {
        const portada = indice ? mediaDesdeCMS(g.portada) : null
        const ejemplo = mostrarAvisos && g.esPlaceholder
        return (
          <Reveal as="li" key={g.id} umbral={0.15} className="guia-fila">
            <span aria-hidden="true" className="guia-fila-numero">
              {formatearIndice(i + 1)}
            </span>
            <div className="guia-fila-texto">
              <p className="text-medida text-fg-muted uppercase">
                {UI.guias.lectura(minutosDeLectura(g.contenido ?? []))}
                {ejemplo && !portada && <PlaceholderBadge className="ml-3 align-middle" />}
              </p>
              <Titulo className={cn('mt-2 text-fg-heading', indice ? 'text-h2' : 'text-h3')}>
                <LinkBase href={rutaPublica('guias', g.slug)} className="guia-link">
                  {g.titulo}
                </LinkBase>
              </Titulo>
              {indice && g.resumen && (
                <Text tono="suave" className="mt-4 max-w-[52ch]">
                  {g.resumen}
                </Text>
              )}
            </div>
            {portada && (
              <div className="guia-fila-imagen">
                <Media
                  media={{ ...portada, alt: '' }}
                  ratio="3/2"
                  sizes="(min-width: 64rem) 30vw, 100vw"
                />
                {ejemplo && <PlaceholderBadge posicion="esquina" />}
              </div>
            )}
          </Reveal>
        )
      })}
    </ol>
  )
}
