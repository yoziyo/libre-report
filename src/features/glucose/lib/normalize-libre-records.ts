import { format, isValid, parse } from 'date-fns'
import type { GlucosePoint, LibreCsvRow } from '../types'

interface NormalizedRecords {
  points: GlucosePoint[]
  minTimestampMs: number | null
  maxTimestampMs: number | null
}

function parseLibreTimestamp(value: string) {
  const parsed = parse(value.trim(), 'yyyy-MM-dd HH:mm', new Date())
  if (isValid(parsed)) return parsed

  const fallback = new Date(value)
  if (Number.isNaN(fallback.getTime())) {
    throw new Error(`유효하지 않은 타임스탬프를 발견했습니다: ${value}`)
  }

  return fallback
}

function toPoint(row: LibreCsvRow, source: 'historical' | 'scan', mgdl: number): GlucosePoint {
  const timestamp = parseLibreTimestamp(row.deviceTimestamp)
  return {
    id: `${source}-${row.index}-${timestamp.getTime()}`,
    rowIndex: row.index,
    source,
    timestamp,
    timestampMs: timestamp.getTime(),
    timestampLabel: format(timestamp, 'yyyy-MM-dd HH:mm'),
    dateLabel: format(timestamp, 'yyyy-MM-dd'),
    timeLabel: format(timestamp, 'HH:mm'),
    mgdl,
    note: row.note,
    recordType: row.recordType,
  }
}

export function normalizeLibreRecords(rows: LibreCsvRow[]): NormalizedRecords {
  const points: GlucosePoint[] = []

  rows.forEach((row) => {
    if (row.historicalGlucose !== null) {
      points.push(toPoint(row, 'historical', row.historicalGlucose))
    }

    if (row.scanGlucose !== null) {
      points.push(toPoint(row, 'scan', row.scanGlucose))
    }
  })

  points.sort((a, b) => a.timestampMs - b.timestampMs)

  return {
    points,
    minTimestampMs: points[0]?.timestampMs ?? null,
    maxTimestampMs: points.at(-1)?.timestampMs ?? null,
  }
}
