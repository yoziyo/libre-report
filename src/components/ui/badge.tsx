import { cva, type VariantProps } from 'class-variance-authority'
import type * as React from 'react'
import { cn } from '../../lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-[var(--radius-pill)] border px-2.5 py-1 text-[12px] font-semibold tracking-[0.01em] transition-colors duration-200',
  {
    variants: {
      variant: {
        default: 'border-border bg-muted text-foreground',
        solid: 'border-primary bg-primary text-primary-foreground',
        orange: 'border-accent/15 bg-accent-soft text-accent',
        highlight: 'border-highlight/25 bg-highlight-soft text-[#8a5a00]',
        outline: 'border-border bg-background text-muted-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge }
