import { describe, expect, it } from 'vitest'
import minimalCsv from '../__fixtures__/libre-minimal.csv?raw'
import { normalizeLibreRecords } from './normalize-libre-records'
import { parseLibreCsv } from './parse-libre-csv'
import { deriveSupportingInsights } from './derive-supporting-insights'

const { rawRows } = parseLibreCsv(minimalCsv)
const { points } = normalizeLibreRecords(rawRows)

describe('deriveSupportingInsights', () => {
  it('derives per-day average/min/max and hour heatmap values', () => {
    const insights = deriveSupportingInsights(points)
    expect(insights.dailyRanges).toHaveLength(1)
    expect(insights.dailyRanges[0]).toEqual({
      dateLabel: '2026-03-31',
      averageMgdl: 121.6,
      minMgdl: 100,
      maxMgdl: 146,
    })
    expect(insights.heatmapRows).toHaveLength(1)
    expect(insights.heatmapRows[0]!.cells[10]!.averageMgdl).toBe(106)
    expect(insights.heatmapRows[0]!.cells[12]!.averageMgdl).toBe(146)
    expect(insights.heatMin).toBe(106)
    expect(insights.heatMax).toBe(146)
  })
})
