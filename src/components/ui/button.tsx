import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import type * as React from 'react'
import { cn } from '../../lib/utils'

const buttonVariants = cva(
  'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] border text-sm font-semibold tracking-[-0.01em] transition-[color,background-color,border-color,opacity,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/60 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default:
          'border-primary bg-primary text-primary-foreground hover:text-accent hover:opacity-80 active:opacity-90',
        secondary:
          'border-border bg-secondary text-secondary-foreground hover:bg-background hover:text-accent',
        outline:
          'border-border bg-background text-foreground hover:bg-muted hover:text-accent',
        ghost:
          'border-transparent bg-transparent text-foreground hover:bg-muted hover:text-accent',
        warm:
          'border-[#b17816]/40 bg-tan text-tan-foreground hover:text-accent',
        quiet:
          'border-input-border bg-input text-muted-foreground hover:bg-background hover:text-accent',
      },
      size: {
        sm: 'h-9 px-3 text-[13px]',
        default: 'h-10 px-4 py-2',
        lg: 'h-12 px-5 text-[15px]',
        icon: 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : 'button'

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button }
