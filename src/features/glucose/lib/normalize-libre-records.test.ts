import { describe, expect, it } from 'vitest'
import minimalCsv from '../__fixtures__/libre-minimal.csv?raw'
import { normalizeLibreRecords } from './normalize-libre-records'
import { parseLibreCsv } from './parse-libre-csv'

const { rawRows } = parseLibreCsv(minimalCsv)

describe('normalizeLibreRecords', () => {
  it('creates sorted point records for historical and scan glucose rows', () => {
    const normalized = normalizeLibreRecords(rawRows)
    expect(normalized.points).toHaveLength(5)
    expect(normalized.points[0]?.source).toBe('historical')
    expect(normalized.points[1]?.source).toBe('scan')
    expect(normalized.points.every((point, index, array) => index === 0 || point.timestampMs >= array[index - 1]!.timestampMs)).toBe(true)
  })
})
