import { endOfDay, isAfter, isBefore, parse, startOfDay } from 'date-fns'
import type { AnalysisFilters, GlucosePoint, NoteEvent } from '../types'

function parseFilterDate(value: string) {
  if (!value) return null
  const dateOnly = parse(value, 'yyyy-MM-dd', new Date())
  if (!Number.isNaN(dateOnly.getTime())) {
    return dateOnly
  }
  const parsed = parse(value, "yyyy-MM-dd'T'HH:mm", new Date())
  return Number.isNaN(parsed.getTime()) ? null : parsed
}

export function filterGlucosePoints(
  points: GlucosePoint[],
  filters: AnalysisFilters,
  options?: { ignoreThreshold?: boolean },
) {
  const from = filters.from ? startOfDay(parseFilterDate(filters.from)!) : null
  const to = filters.to ? endOfDay(parseFilterDate(filters.to)!) : null
  const rawThreshold = options?.ignoreThreshold ? null : Number(filters.threshold || '')
  const threshold = rawThreshold !== null && Number.isFinite(rawThreshold) ? rawThreshold : null

  return points.filter((point) => {
    if (!filters.includeHistorical && point.source === 'historical') return false
    if (!filters.includeScan && point.source === 'scan') return false
    if (from && isBefore(point.timestamp, from)) return false
    if (to && isAfter(point.timestamp, to)) return false
    if (threshold !== null && point.mgdl < threshold) return false
    return true
  })
}

export function filterEventsByRange(events: NoteEvent[], filters: AnalysisFilters) {
  const from = filters.from ? startOfDay(parseFilterDate(filters.from)!) : null
  const to = filters.to ? endOfDay(parseFilterDate(filters.to)!) : null

  return events.filter((event) => {
    if (from && isBefore(event.timestamp, from)) return false
    if (to && isAfter(event.timestamp, to)) return false
    return true
  })
}

export function formatDateTimeInput(timestampMs: number | null) {
  if (timestampMs === null) return ''
  const date = new Date(timestampMs)
  const year = date.getFullYear()
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')
  const hours = `${date.getHours()}`.padStart(2, '0')
  const minutes = `${date.getMinutes()}`.padStart(2, '0')
  return `${year}-${month}-${day}T${hours}:${minutes}`
}

export function formatDateInput(timestampMs: number | null) {
  if (timestampMs === null) return ''
  const date = new Date(timestampMs)
  const year = date.getFullYear()
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')
  return `${year}-${month}-${day}`
}
