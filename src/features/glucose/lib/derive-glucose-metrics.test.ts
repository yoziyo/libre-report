import { describe, expect, it } from 'vitest'
import minimalCsv from '../__fixtures__/libre-minimal.csv?raw'
import { deriveGlucoseMetrics } from './derive-glucose-metrics'
import { normalizeLibreRecords } from './normalize-libre-records'
import { parseLibreCsv } from './parse-libre-csv'

const { rawRows } = parseLibreCsv(minimalCsv)
const { points } = normalizeLibreRecords(rawRows)

describe('deriveGlucoseMetrics', () => {
  it('computes expected summary values for visible points', () => {
    const metrics = deriveGlucoseMetrics(points)
    expect(metrics.pointCount).toBe(5)
    expect(metrics.averageMgdl).toBe(121.6)
    expect(metrics.medianMgdl).toBe(118)
    expect(metrics.minMgdl).toBe(100)
    expect(metrics.maxMgdl).toBe(146)
    expect(metrics.lowCount).toBe(0)
    expect(metrics.highCount).toBe(1)
    expect(metrics.inRangeCount).toBe(4)
    expect(metrics.lowRatio).toBe(0)
    expect(metrics.inRangeRatio).toBe(80)
    expect(metrics.highRatio).toBe(20)
  })

  it('handles empty sets safely', () => {
    const metrics = deriveGlucoseMetrics([])
    expect(metrics.pointCount).toBe(0)
    expect(metrics.averageMgdl).toBeNull()
    expect(metrics.medianMgdl).toBeNull()
    expect(metrics.lastPoint).toBeNull()
  })
})
