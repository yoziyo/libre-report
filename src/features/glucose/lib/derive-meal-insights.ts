import type { NoteEvent } from '../types'

export interface MealItemInsight {
  itemLabel: string
  occurrenceCount: number
  averagePeakDeltaMgdl: number | null
  averagePeakMgdl: number | null
  maxPeakMgdl: number | null
  lastSeenAt: string
}

export interface MealResponseInsight {
  eventId: string
  timestampLabel: string
  notePreview: string
  baselineMgdl: number | null
  peakMgdl: number | null
  peakDeltaMgdl: number | null
}

export interface MealInsights {
  mealEventCount: number
  analyzableMealEventCount: number
  topItems: MealItemInsight[]
  recentResponses: MealResponseInsight[]
}

const GENERIC_ITEM_PATTERNS = [
  /^식사$/,
  /^식사 메모$/,
  /^메모$/,
  /^기록$/,
  /^기록 메모$/,
  /^간식$/,
  /^식후$/,
  /^식전$/,
  /^공복$/,
]

function round1(value: number) {
  return Number(value.toFixed(1))
}

function pickPeakDelta(event: NoteEvent) {
  const deltas = event.windows
    .map((window) => window.peakDeltaMgdl)
    .filter((value): value is number => value !== null)

  return deltas.length > 0 ? Math.max(...deltas) : null
}

function normalizeMealItem(raw: string) {
  const cleaned = raw
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[0-9]+([./][0-9]+)?\s*(g|그램|개|장|알|조각|팩|컵|인분|스푼|숟갈|단위)?/gi, ' ')
    .replace(/\s*(공기|개|장|알|조각|팩|컵|인분|스푼|숟갈)\s*/g, ' ')
    .replace(/[+:/,&]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  if (!cleaned || cleaned.length < 2) return null
  if (GENERIC_ITEM_PATTERNS.some((pattern) => pattern.test(cleaned))) return null

  return cleaned
}

function extractMealItems(note: string) {
  const items = note
    .split(/[\n,·•]/)
    .map((fragment) => normalizeMealItem(fragment))
    .filter((value): value is string => value !== null)

  return Array.from(new Set(items))
}

export function deriveMealInsights(events: NoteEvent[]): MealInsights {
  const mealEvents = events.filter((event) => event.tags.includes('meal'))
  const analyzableMealEvents = mealEvents.filter((event) => pickPeakDelta(event) !== null || event.peakMgdl !== null)

  const itemMap = new Map<
    string,
    {
      eventIds: Set<string>
      peakDeltas: number[]
      peaks: number[]
      lastSeenAt: string
    }
  >()

  for (const event of analyzableMealEvents) {
    const items = extractMealItems(event.note)
    const peakDelta = pickPeakDelta(event)

    for (const item of items) {
      const current = itemMap.get(item) ?? {
        eventIds: new Set<string>(),
        peakDeltas: [],
        peaks: [],
        lastSeenAt: event.timestampLabel,
      }

      if (current.eventIds.has(event.id)) continue

      current.eventIds.add(event.id)
      if (peakDelta !== null) current.peakDeltas.push(peakDelta)
      if (event.peakMgdl !== null) current.peaks.push(event.peakMgdl)
      current.lastSeenAt = current.lastSeenAt > event.timestampLabel ? current.lastSeenAt : event.timestampLabel
      itemMap.set(item, current)
    }
  }

  const topItems = Array.from(itemMap.entries())
    .map(([itemLabel, insight]) => ({
      itemLabel,
      occurrenceCount: insight.eventIds.size,
      averagePeakDeltaMgdl:
        insight.peakDeltas.length > 0
          ? round1(insight.peakDeltas.reduce((sum, value) => sum + value, 0) / insight.peakDeltas.length)
          : null,
      averagePeakMgdl:
        insight.peaks.length > 0
          ? round1(insight.peaks.reduce((sum, value) => sum + value, 0) / insight.peaks.length)
          : null,
      maxPeakMgdl: insight.peaks.length > 0 ? Math.max(...insight.peaks) : null,
      lastSeenAt: insight.lastSeenAt,
    }))
    .sort((left, right) => {
      const deltaGap = (right.averagePeakDeltaMgdl ?? Number.NEGATIVE_INFINITY) - (left.averagePeakDeltaMgdl ?? Number.NEGATIVE_INFINITY)
      if (deltaGap !== 0) return deltaGap
      if (right.occurrenceCount !== left.occurrenceCount) return right.occurrenceCount - left.occurrenceCount
      return left.itemLabel.localeCompare(right.itemLabel, 'ko')
    })
    .slice(0, 6)

  const recentResponses = analyzableMealEvents
    .map((event) => ({
      eventId: event.id,
      timestampLabel: event.timestampLabel,
      notePreview: event.notePreview,
      baselineMgdl: event.baselineMgdl,
      peakMgdl: event.peakMgdl,
      peakDeltaMgdl: pickPeakDelta(event),
    }))
    .sort((left, right) => right.timestampLabel.localeCompare(left.timestampLabel, 'ko'))
    .slice(0, 5)

  return {
    mealEventCount: mealEvents.length,
    analyzableMealEventCount: analyzableMealEvents.length,
    topItems,
    recentResponses,
  }
}
