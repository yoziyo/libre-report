import type * as React from 'react'
import { cn } from '../../lib/utils'

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'flex h-10 w-full min-w-0 rounded-[var(--radius-xs)] border border-input-border bg-input px-3 py-2 text-sm text-input-foreground shadow-none outline-none transition-[border-color,box-shadow,background-color,color] duration-200 placeholder:text-muted-foreground focus-visible:border-[#3b82f6] focus-visible:ring-4 focus-visible:ring-ring/60 disabled:cursor-not-allowed disabled:opacity-60',
        className,
      )}
      {...props}
    />
  )
}

export { Input }
