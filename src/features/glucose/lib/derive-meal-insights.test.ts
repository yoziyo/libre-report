import { describe, expect, it } from 'vitest'
import type { NoteEvent } from '../types'
import { deriveMealInsights } from './derive-meal-insights'

function event(overrides: Partial<NoteEvent>): NoteEvent {
  return {
    id: 'event',
    rowIndex: 1,
    timestamp: new Date('2026-04-01T12:00:00'),
    timestampMs: new Date('2026-04-01T12:00:00').getTime(),
    timestampLabel: '2026-04-01 12:00',
    note: '현미밥 1공기, 닭가슴살',
    notePreview: '현미밥 1공기 · 닭가슴살',
    tags: ['meal'],
    baselineMgdl: 102,
    peakMgdl: 146,
    windows: [
      { minutes: 30, endMgdl: 132, deltaMgdl: 30, peakMgdl: 140, peakDeltaMgdl: 38, pointCount: 2 },
      { minutes: 60, endMgdl: 141, deltaMgdl: 39, peakMgdl: 146, peakDeltaMgdl: 44, pointCount: 4 },
      { minutes: 120, endMgdl: 130, deltaMgdl: 28, peakMgdl: 146, peakDeltaMgdl: 44, pointCount: 7 },
    ],
    ...overrides,
  }
}

describe('deriveMealInsights', () => {
  it('aggregates meal items and response metrics', () => {
    const insights = deriveMealInsights([
      event({ id: 'a' }),
      event({
        id: 'b',
        timestampLabel: '2026-04-02 12:00',
        note: '현미밥 2공기\n계란말이',
        notePreview: '현미밥 2공기 · 계란말이',
        peakMgdl: 154,
        windows: [
          { minutes: 30, endMgdl: 136, deltaMgdl: 28, peakMgdl: 150, peakDeltaMgdl: 48, pointCount: 2 },
          { minutes: 60, endMgdl: 149, deltaMgdl: 41, peakMgdl: 154, peakDeltaMgdl: 52, pointCount: 4 },
          { minutes: 120, endMgdl: 140, deltaMgdl: 32, peakMgdl: 154, peakDeltaMgdl: 52, pointCount: 6 },
        ],
      }),
    ])

    expect(insights.mealEventCount).toBe(2)
    expect(insights.analyzableMealEventCount).toBe(2)
    expect(insights.topItems).toContainEqual(
      expect.objectContaining({
      itemLabel: '현미밥',
      occurrenceCount: 2,
      averagePeakDeltaMgdl: 48,
      maxPeakMgdl: 154,
      }),
    )
    expect(insights.recentResponses[0]?.eventId).toBe('b')
  })

  it('filters out generic memo labels from item ranking', () => {
    const insights = deriveMealInsights([
      event({
        id: 'generic',
        note: '식사 메모',
        notePreview: '식사 메모',
      }),
    ])

    expect(insights.topItems).toHaveLength(0)
    expect(insights.recentResponses).toHaveLength(1)
  })
})
