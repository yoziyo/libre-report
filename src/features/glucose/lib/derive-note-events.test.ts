import { describe, expect, it } from 'vitest'
import minimalCsv from '../__fixtures__/libre-minimal.csv?raw'
import { deriveNoteEvents } from './derive-note-events'
import { normalizeLibreRecords } from './normalize-libre-records'
import { parseLibreCsv } from './parse-libre-csv'
import type { LibreCsvRow } from '../types'

const { rawRows } = parseLibreCsv(minimalCsv)
const { points } = normalizeLibreRecords(rawRows)
const events = deriveNoteEvents(rawRows, points)

describe('deriveNoteEvents', () => {
  it('detects note tags from memo text', () => {
    const exercise = events.find((event) => event.tags.includes('exercise'))
    const meal = events.find((event) => event.tags.includes('meal'))
    const fingerstick = events.find((event) => event.tags.includes('fingerstick'))
    expect(exercise).toBeTruthy()
    expect(meal).toBeTruthy()
    expect(fingerstick).toBeTruthy()
  })

  it('computes 30/60/120-minute window summaries', () => {
    const meal = events.find((event) => event.tags.includes('meal'))
    expect(meal?.windows).toHaveLength(3)
    expect(meal?.windows.map((window) => window.minutes)).toEqual([30, 60, 120])
    expect(meal?.windows[0]?.endMgdl).toBe(146)
  })

  it('falls back to neutral note tagging when no heuristic matches', () => {
    const neutralRows: LibreCsvRow[] = [
      {
        index: 999,
        device: 'Libre',
        serialNumber: 'DEMO-SERIAL-0001',
        deviceTimestamp: '2026-03-31 18:00',
        recordType: '6',
        historicalGlucose: null,
        scanGlucose: null,
        stripGlucose: null,
        carbs: null,
        rapidInsulinUnits: null,
        longInsulinUnits: null,
        note: '기록 메모만 남김',
      },
    ]

    const neutralEvent = deriveNoteEvents(neutralRows, points)[0]
    expect(neutralEvent?.tags).toEqual(['note'])
  })

  it('keeps generated previews free of banned medical phrasing', () => {
    const banned = /diagnosis|caused by|insulin worked|normal for you|should|must/i
    events.forEach((event) => {
      expect(event.notePreview).not.toMatch(banned)
    })
  })
})
