import { memo } from 'react'
import { Badge } from '../../../components/ui/badge'
import { Card, CardContent } from '../../../components/ui/card'
import { cn } from '../../../lib/utils'
import { getEventTagLabel } from '../lib/display-labels'
import type { NoteEvent } from '../types'

function formatDelta(value: number | null) {
  if (value === null) return '—'
  const prefix = value > 0 ? '+' : ''
  return `${prefix}${value} mg/dL`
}

export const EventDetailCard = memo(function EventDetailCard({
  event,
  selected = false,
  onSelect,
}: {
  event: NoteEvent
  selected?: boolean
  onSelect?: (event: NoteEvent) => void
}) {
  return (
    <Card
      role={onSelect ? 'button' : undefined}
      tabIndex={onSelect ? 0 : undefined}
      aria-pressed={onSelect ? selected : undefined}
      onClick={onSelect ? () => onSelect(event) : undefined}
      onKeyDown={
        onSelect
          ? (keyboardEvent) => {
              if (keyboardEvent.key === 'Enter' || keyboardEvent.key === ' ') {
                keyboardEvent.preventDefault()
                onSelect(event)
              }
            }
          : undefined
      }
      className={cn(
        'bg-background transition-[background-color,box-shadow,border-color,transform] duration-200',
        onSelect &&
          'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 hover:-translate-y-px hover:border-accent/35 hover:bg-muted/35',
        selected &&
          'border-accent/45 bg-accent-soft/40 shadow-[0_18px_40px_-24px_rgba(245,78,0,0.45)] ring-1 ring-accent/25',
      )}
    >
      <CardContent className="space-y-4 pt-5">
        <div className="flex flex-wrap items-center gap-2">
          {event.tags.map((tag) => (
            <Badge key={tag} variant={tag === 'exercise' || tag === 'meal' ? 'orange' : 'outline'}>
              {getEventTagLabel(tag)}
            </Badge>
          ))}
          <Badge variant="highlight" className={cn(selected && 'border-accent/35 bg-background text-accent')}>
            {event.timestampLabel}
          </Badge>
        </div>
        <p className="text-sm leading-[1.7] text-foreground/90">{event.notePreview}</p>
        <div className="grid gap-2 sm:grid-cols-3">
          {event.windows.map((window) => (
            <div
              key={window.minutes}
              className={cn(
                'rounded-[var(--radius-sm)] border border-border bg-muted/45 px-3 py-3',
                selected && 'border-accent/20 bg-background/80',
              )}
            >
              <p className="text-[13px] font-bold uppercase tracking-[0.03em] text-muted-foreground">
                +{window.minutes}분
              </p>
              <p className="mt-1 text-sm font-semibold text-headline">
                끝 {window.endMgdl !== null ? `${window.endMgdl} mg/dL` : '—'}
              </p>
              <p className="text-sm text-muted-foreground">변화 {formatDelta(window.deltaMgdl)}</p>
              <p className="text-sm text-muted-foreground">
                최고 {window.peakMgdl !== null ? `${window.peakMgdl} mg/dL` : '—'}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
})
