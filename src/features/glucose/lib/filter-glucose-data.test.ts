import { describe, expect, it } from 'vitest'
import minimalCsv from '../__fixtures__/libre-minimal.csv?raw'
import { filterGlucosePoints } from './filter-glucose-data'
import { normalizeLibreRecords } from './normalize-libre-records'
import { parseLibreCsv } from './parse-libre-csv'

const { rawRows } = parseLibreCsv(minimalCsv)
const { points } = normalizeLibreRecords(rawRows)

describe('filterGlucosePoints', () => {
  it('filters by datetime range', () => {
    const filtered = filterGlucosePoints(points, {
      from: '2026-03-31',
      to: '2026-03-31',
      threshold: '',
      includeHistorical: true,
      includeScan: true,
    })

    expect(filtered.length).toBe(5)
  })

  it('filters by threshold and source toggles', () => {
    const filtered = filterGlucosePoints(points, {
      from: '',
      to: '',
      threshold: '120',
      includeHistorical: false,
      includeScan: true,
    })

    expect(filtered).toHaveLength(1)
    expect(filtered[0]?.source).toBe('scan')
    expect(filtered[0]?.mgdl).toBe(146)
  })

  it('supports combined range and threshold filters', () => {
    const filtered = filterGlucosePoints(points, {
      from: '2026-03-31',
      to: '2026-03-31',
      threshold: '140',
      includeHistorical: true,
      includeScan: true,
    })

    expect(filtered).toHaveLength(1)
    expect(filtered[0]?.timestampLabel).toBe('2026-03-31 12:30')
  })

  it('returns an empty set when no rows match', () => {
    const filtered = filterGlucosePoints(points, {
      from: '2026-03-31T14:00',
      to: '2026-03-31T15:00',
      threshold: '200',
      includeHistorical: true,
      includeScan: true,
    })

    expect(filtered).toHaveLength(0)
  })
})
