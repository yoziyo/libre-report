import { describe, expect, it } from 'vitest'
import minimalCsv from '../__fixtures__/libre-minimal.csv?raw'
import sampleCsv from '../__fixtures__/libre-sample.csv?raw'
import malformedCsv from '../__fixtures__/libre-malformed.csv?raw'
import { parseLibreCsv } from './parse-libre-csv'

describe('parseLibreCsv', () => {
  it('parses metadata and raw rows from a Libre CSV', () => {
    const result = parseLibreCsv(sampleCsv, 'libre-sample.csv')
    expect(result.metadata.creator).toBeTruthy()
    expect(result.rawRows.length).toBeGreaterThan(10)
    expect(result.rawRows[0]?.deviceTimestamp).toBeTruthy()
  })

  it('preserves record types and blank glucose columns', () => {
    const result = parseLibreCsv(minimalCsv)
    expect(result.rawRows[1]?.recordType).toBe('1')
    expect(result.rawRows[1]?.historicalGlucose).toBeNull()
    expect(result.rawRows[1]?.scanGlucose).toBe(112)
    expect(result.rawRows[2]?.recordType).toBe('6')
    expect(result.rawRows[2]?.historicalGlucose).toBeNull()
    expect(result.rawRows[2]?.scanGlucose).toBeNull()
    expect(result.rawRows[2]?.note).toContain('운동')
  })

  it('throws on malformed headers', () => {
    expect(() => parseLibreCsv(malformedCsv)).toThrow(/헤더/)
  })
})
