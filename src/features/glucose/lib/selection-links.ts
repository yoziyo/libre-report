import type { GlucosePoint, NoteEvent } from '../types'

function comparePointCandidates(current: GlucosePoint | null, candidate: GlucosePoint, event: NoteEvent) {
  if (!current) return candidate

  const currentRowMatch = current.rowIndex === event.rowIndex
  const candidateRowMatch = candidate.rowIndex === event.rowIndex
  if (currentRowMatch !== candidateRowMatch) {
    return candidateRowMatch ? candidate : current
  }

  const currentTimestampDelta = Math.abs(current.timestampMs - event.timestampMs)
  const candidateTimestampDelta = Math.abs(candidate.timestampMs - event.timestampMs)
  if (currentTimestampDelta !== candidateTimestampDelta) {
    return candidateTimestampDelta < currentTimestampDelta ? candidate : current
  }

  if (current.source !== candidate.source) {
    return candidate.source === 'scan' ? candidate : current
  }

  return candidate.id < current.id ? candidate : current
}

function compareEventCandidates(current: NoteEvent | null, candidate: NoteEvent, point: GlucosePoint) {
  if (!current) return candidate

  const currentRowMatch = current.rowIndex === point.rowIndex
  const candidateRowMatch = candidate.rowIndex === point.rowIndex
  if (currentRowMatch !== candidateRowMatch) {
    return candidateRowMatch ? candidate : current
  }

  const currentTimestampDelta = Math.abs(current.timestampMs - point.timestampMs)
  const candidateTimestampDelta = Math.abs(candidate.timestampMs - point.timestampMs)
  if (currentTimestampDelta !== candidateTimestampDelta) {
    return candidateTimestampDelta < currentTimestampDelta ? candidate : current
  }

  return candidate.id < current.id ? candidate : current
}

export function findLinkedPointForEvent(event: NoteEvent, points: GlucosePoint[]) {
  return points.reduce<GlucosePoint | null>(
    (selected, candidate) => comparePointCandidates(selected, candidate, event),
    null,
  )
}

export function findLinkedEventForPoint(point: GlucosePoint, events: NoteEvent[]) {
  return events.reduce<NoteEvent | null>(
    (selected, candidate) => compareEventCandidates(selected, candidate, point),
    null,
  )
}
