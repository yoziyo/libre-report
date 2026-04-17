import { useEffect, useRef } from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card'
import { getEventTagLabel } from '../lib/display-labels'
import { EventDetailCard } from './event-detail-card'
import type { NoteEvent } from '../types'

function formatAccessibleEvent(event: NoteEvent) {
  const tagText = event.tags.map(getEventTagLabel).join(', ')
  const windowText = event.windows
    .map((window) => {
      const end = window.endMgdl !== null ? `${window.endMgdl} mg/dL` : '데이터 없음'
      const delta =
        window.deltaMgdl !== null
          ? `${window.deltaMgdl > 0 ? '+' : ''}${window.deltaMgdl} mg/dL`
          : '변화 없음'
      const peak = window.peakMgdl !== null ? `${window.peakMgdl} mg/dL` : '데이터 없음'
      return `${window.minutes}분 후 끝 ${end}, 변화 ${delta}, 최고 ${peak}`
    })
    .join(' / ')

  return `${event.timestampLabel} · 태그 ${tagText} · ${event.notePreview} · ${windowText}`
}

export function EventSummaryPanel({
  events,
  selectedEventId = null,
  onSelectEvent,
}: {
  events: NoteEvent[]
  selectedEventId?: string | null
  onSelectEvent?: (event: NoteEvent) => void
}) {
  const virtualContainerRef = useRef<HTMLDivElement>(null)
  const staticListRef = useRef<HTMLOListElement>(null)
  const shouldVirtualize = events.length > 24
  // eslint-disable-next-line react-hooks/incompatible-library
  const rowVirtualizer = useVirtualizer({
    count: events.length,
    getItemKey: (index) => events[index]?.id ?? index,
    getScrollElement: () => virtualContainerRef.current,
    estimateSize: () => 208,
    overscan: 6,
    initialRect: {
      width: 0,
      height: 720,
    },
  })

  const virtualRows = rowVirtualizer.getVirtualItems()
  const renderedVirtualRows =
    virtualRows.length > 0
      ? virtualRows.map((virtualRow) => ({
          index: virtualRow.index,
          start: virtualRow.start,
          key: `${virtualRow.key}`,
        }))
      : events.slice(0, Math.min(events.length, 12)).map((_, index) => ({
          index,
          start: index * 208,
        key: `fallback-${index}`,
      }))
  const selectedIndex = events.findIndex((event) => event.id === selectedEventId)

  useEffect(() => {
    if (selectedIndex < 0) return

    if (shouldVirtualize) {
      rowVirtualizer.scrollToIndex(selectedIndex, { align: 'center' })
      return
    }

    const container = staticListRef.current
    const item = container?.querySelector<HTMLElement>(`[data-event-id="${selectedEventId}"]`)
    item?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [rowVirtualizer, selectedEventId, selectedIndex, shouldVirtualize])

  return (
    <Card className="xl:flex xl:h-[860px] xl:flex-col">
      <CardHeader>
        <CardTitle className="text-xl">메모</CardTitle>
        <CardDescription>
          식사·운동·손끝채혈 메모를 시간 순서대로 확인할 수 있습니다.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0 xl:flex xl:min-h-0 xl:flex-1 xl:flex-col">
        {events.length > 0 ? (
          shouldVirtualize ? (
            <>
              <div
                ref={virtualContainerRef}
                data-virtualized-events="true"
                className="max-h-[780px] overflow-auto xl:h-full xl:max-h-none"
              >
                <ol
                  aria-label="메모 기반 이벤트"
                  className="relative list-none"
                  role="list"
                  style={{
                    height: `${rowVirtualizer.getTotalSize()}px`,
                  }}
                >
                  {renderedVirtualRows.map((virtualRow) => {
                    const event = events[virtualRow.index]
                    if (!event) return null

                    return (
                      <li
                        key={virtualRow.key}
                        data-event-id={event.id}
                        data-index={virtualRow.index}
                        data-virtualized-event-item="true"
                        aria-posinset={virtualRow.index + 1}
                        aria-setsize={events.length}
                        className="box-border pb-4"
                        ref={(node) => {
                          if (node) rowVirtualizer.measureElement(node)
                        }}
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          transform: `translateY(${virtualRow.start}px)`,
                        }}
                      >
                        <EventDetailCard
                          event={event}
                          selected={event.id === selectedEventId}
                          onSelect={onSelectEvent}
                        />
                      </li>
                    )
                  })}
                </ol>
              </div>
              <ol aria-label="메모 기반 이벤트 접근성 요약" className="sr-only">
                {events.map((event) => (
                  <li key={`${event.id}-summary`}>{formatAccessibleEvent(event)}</li>
                ))}
              </ol>
            </>
          ) : (
            <div className="max-h-[780px] overflow-auto xl:h-full xl:max-h-none">
              <ol
                ref={staticListRef}
                aria-label="메모 기반 이벤트"
                className="list-none flex flex-col gap-4"
                data-virtualized-events="false"
              >
                {events.map((event) => (
                  <li key={event.id} data-event-id={event.id} data-virtualized-event-item="false">
                    <EventDetailCard
                      event={event}
                      selected={event.id === selectedEventId}
                      onSelect={onSelectEvent}
                    />
                  </li>
                ))}
              </ol>
            </div>
          )
        ) : (
          <p className="text-sm leading-[1.7] text-muted-foreground">현재 범위에는 메모 기반 이벤트가 없습니다.</p>
        )}
      </CardContent>
    </Card>
  )
}
