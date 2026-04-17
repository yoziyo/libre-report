import { addMinutes, format, isAfter } from 'date-fns'
import type { EventTag, EventWindowSummary, GlucosePoint, LibreCsvRow, NoteEvent } from '../types'

const MEAL_PATTERN = /오이|칼국수|샐러드|계란|식빵|빵|밥|김치|면|닭|meal|food|breakfast|lunch|dinner|snack|식사/i
const EXERCISE_PATTERN = /운동|exercise|workout|walk|run/i
const FINGERSTICK_PATTERN = /손끝채혈|fingerstick|strip|식1|식2/i
const FASTING_PATTERN = /공복|fasting/i

function buildStructuredFallback(row: LibreCsvRow) {
  const parts: string[] = []
  if (row.carbs !== null) parts.push(`탄수화물 ${row.carbs}g`)
  if (row.rapidInsulinUnits !== null) parts.push(`초속효성 인슐린 ${row.rapidInsulinUnits}U`)
  if (row.longInsulinUnits !== null) parts.push(`지속형 인슐린 ${row.longInsulinUnits}U`)
  if (row.stripGlucose !== null) parts.push(`스트립 혈당 ${row.stripGlucose} mg/dL`)
  return parts.join(' · ')
}

function detectTags(note: string): EventTag[] {
  const tags: EventTag[] = []
  if (MEAL_PATTERN.test(note)) tags.push('meal')
  if (EXERCISE_PATTERN.test(note)) tags.push('exercise')
  if (FINGERSTICK_PATTERN.test(note)) tags.push('fingerstick')
  if (FASTING_PATTERN.test(note)) tags.push('fasting')
  if (tags.length === 0) tags.push('note')
  return Array.from(new Set(tags))
}

function buildWindowSummary(
  eventTimestamp: Date,
  baselinePoint: GlucosePoint | null,
  points: GlucosePoint[],
  minutes: 30 | 60 | 120,
): EventWindowSummary {
  const windowEnd = addMinutes(eventTimestamp, minutes)
  const inWindow = points.filter(
    (point) => isAfter(point.timestamp, eventTimestamp) && point.timestamp <= windowEnd,
  )

  if (inWindow.length === 0) {
    return {
      minutes,
      endMgdl: null,
      deltaMgdl: null,
      peakMgdl: null,
      peakDeltaMgdl: null,
      pointCount: 0,
    }
  }

  const endMgdl = inWindow.at(-1)?.mgdl ?? null
  const peakMgdl = Math.max(...inWindow.map((point) => point.mgdl))

  return {
    minutes,
    endMgdl,
    deltaMgdl:
      baselinePoint && endMgdl !== null ? Number((endMgdl - baselinePoint.mgdl).toFixed(1)) : null,
    peakMgdl,
    peakDeltaMgdl:
      baselinePoint !== null ? Number((peakMgdl - baselinePoint.mgdl).toFixed(1)) : null,
    pointCount: inWindow.length,
  }
}

export function deriveNoteEvents(rawRows: LibreCsvRow[], points: GlucosePoint[]): NoteEvent[] {
  const events = rawRows
    .map((row) => {
      const rawNote = row.note.trim() || buildStructuredFallback(row)
      if (!rawNote) return null

      const timestamp = new Date(`${row.deviceTimestamp.replace(' ', 'T')}:00`)
      if (Number.isNaN(timestamp.getTime())) return null

      const baselinePoint =
        [...points]
          .reverse()
          .find((point) => point.timestampMs <= timestamp.getTime()) ?? null

      const windows = [30, 60, 120].map((minutes) =>
        buildWindowSummary(timestamp, baselinePoint, points, minutes as 30 | 60 | 120),
      )

      const preview = rawNote.split(/\r?\n/).filter(Boolean).slice(0, 2).join(' · ').slice(0, 120)
      const tags = detectTags(rawNote)
      const allWindowPeaks = windows.map((window) => window.peakMgdl).filter((value): value is number => value !== null)

      return {
        id: `event-${row.index}-${timestamp.getTime()}`,
        rowIndex: row.index,
        timestamp,
        timestampMs: timestamp.getTime(),
        timestampLabel: format(timestamp, 'yyyy-MM-dd HH:mm'),
        note: rawNote,
        notePreview: preview,
        tags,
        baselineMgdl: baselinePoint?.mgdl ?? null,
        peakMgdl: allWindowPeaks.length > 0 ? Math.max(...allWindowPeaks) : null,
        windows,
      } satisfies NoteEvent
    })
    .filter((event): event is NoteEvent => event !== null)

  return events.sort((a, b) => b.timestampMs - a.timestampMs)
}
