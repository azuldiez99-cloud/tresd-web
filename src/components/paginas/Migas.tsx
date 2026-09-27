import Link from 'next/link'

import { cn } from '@/lib/cn'
import type { Miga } from '@/lib/seo/schemas'
import { UI } from '@/lib/ui-strings'

type Props = { migas: Miga[]; className?: string }

/**
 * Migas de pan visibles (docs/06 §1.4): páginas de 2.º nivel. El último tramo es la página actual
 * (sin link, `aria-current`). El `BreadcrumbList` lo agrega la página con los mismos datos.
 */
export function Migas({ migas, className }: Props) {
  return (
    <nav aria-label={UI.migas} className={cn('text-small', className)}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-fg-muted">
        {migas.map((miga, i) =>
          i < migas.length - 1 ? (
            <li key={miga.ruta} className="flex items-center gap-x-2">
              <Link href={miga.ruta} className="link area-tactil">
                {miga.nombre}
              </Link>
              <span aria-hidden="true">/</span>
            </li>
          ) : (
            <li key={miga.ruta} aria-current="page" className="text-fg">
              {miga.nombre}
            </li>
          ),
        )}
      </ol>
    </nav>
  )
}
