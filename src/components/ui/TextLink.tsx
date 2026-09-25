import { cn } from '@/lib/cn'

import { LinkBase, type LinkBaseProps } from './LinkBase'

/** Link dentro de un texto: color de link del tema y subrayado que se engrosa en hover (docs/02 §6). */
export function TextLink({ className, ...props }: LinkBaseProps) {
  return <LinkBase {...props} className={cn('link', className)} />
}
