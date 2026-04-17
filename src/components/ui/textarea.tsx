import type * as React from 'react'
import { cn } from '../../lib/utils'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'flex min-h-28 w-full rounded-[var(--radius-xs)] border border-input-border bg-input px-3 py-2 text-sm leading-[1.6] text-input-foreground shadow-none outline-none transition-[border-color,box-shadow,background-color,color] duration-200 placeholder:text-muted-foreground focus-visible:border-[#3b82f6] focus-visible:ring-4 focus-visible:ring-ring/60 disabled:cursor-not-allowed disabled:opacity-60',
        className,
      )}
      {...props}
    />
  )
}

export { Textarea }
