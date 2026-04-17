import { describe, expect, it } from 'vitest'
import type { GlucosePoint, NoteEvent } from '../types'
import { findLinkedEventForPoint, findLinkedPointForEvent } from './selection-links'

const point = (overrides: Partial<GlucosePoint>): GlucosePoint => ({
  id: 'point',
  rowIndex: 1,
  source: 'historical',
  timestamp: new Date('2026-04-12T03:15:00'),
  timestampMs: new Date('2026-04-12T03:15:00').getTime(),
  timestampLabel: '2026-04-12 03:15',
  dateLabel: '2026-04-12',
  timeLabel: '03:15',
  mgdl: 112,
  note: '',
  recordType: 'record',
  ...overrides,
})

const event = (overrides: Partial<NoteEvent>): NoteEvent => ({
  id: 'event',
  rowIndex: 1,
  timestamp: new Date('2026-04-12T03:15:00'),
  timestampMs: new Date('2026-04-12T03:15:00').getTime(),
  timestampLabel: '2026-04-12 03:15',
  note: '메모',
  notePreview: '메모',
  tags: ['note'],
  baselineMgdl: 112,
  peakMgdl: 130,
  windows: [],
  ...overrides,
})

describe('selection-links', () => {
  it('prefers an exact row match when linking an event to points', () => {
    const linked = findLinkedPointForEvent(event({ rowIndex: 8, timestampMs: 1000 }), [
      point({ id: 'nearer-time', rowIndex: 3, timestampMs: 1005 }),
      point({ id: 'exact-row', rowIndex: 8, timestampMs: 5000 }),
    ])

    expect(linked?.id).toBe('exact-row')
  })

  it('prefers scan points when multiple point candidates are otherwise tied', () => {
    const linked = findLinkedPointForEvent(event({ rowIndex: 3, timestampMs: 1000 }), [
      point({ id: 'historical', rowIndex: 3, timestampMs: 1000, source: 'historical' }),
      point({ id: 'scan', rowIndex: 3, timestampMs: 1000, source: 'scan' }),
    ])

    expect(linked?.id).toBe('scan')
  })

  it('prefers an exact row match when linking a point to events', () => {
    const linked = findLinkedEventForPoint(point({ rowIndex: 9, timestampMs: 1000 }), [
      event({ id: 'closer-time', rowIndex: 2, timestampMs: 1001 }),
      event({ id: 'exact-row', rowIndex: 9, timestampMs: 6000 }),
    ])

    expect(linked?.id).toBe('exact-row')
  })

  it('falls back to nearest timestamp when there is no exact row match', () => {
    const linked = findLinkedEventForPoint(point({ rowIndex: 99, timestampMs: 3000 }), [
      event({ id: 'far', rowIndex: 1, timestampMs: 1000 }),
      event({ id: 'near', rowIndex: 2, timestampMs: 2800 }),
    ])

    expect(linked?.id).toBe('near')
  })
})
