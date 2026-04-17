import Papa from 'papaparse'
import type { CsvMetadata, LibreCsvRow } from '../types'

interface ParsedLibreCsv {
  metadata: CsvMetadata
  rawRows: LibreCsvRow[]
}

const HEADER_ALIASES = {
  device: ['장치', 'Device'],
  serialNumber: ['일련 번호', 'Serial Number'],
  deviceTimestamp: ['장치 타임스탬프', 'Device Timestamp'],
  recordType: ['기록 유형', 'Record Type'],
  historicalGlucose: ['과거 혈당 mg/dL', 'Historic Glucose mg/dL', 'Historical Glucose mg/dL'],
  scanGlucose: ['혈당 스캔 mg/dL', 'Scan Glucose mg/dL'],
  stripGlucose: ['스트립 혈당 mg/dL', 'Strip Glucose mg/dL'],
  note: ['메모', 'Notes', 'Note'],
  carbs: ['탄수화물(그램)', 'Carbohydrates (grams)'],
  rapidInsulinUnits: ['초속효성 인슐린(단위)', 'Rapid-Acting Insulin (units)'],
  longInsulinUnits: ['지속형 인슐린(단위)', 'Long-Acting Insulin (units)'],
} as const

function findHeaderIndex(headers: string[], aliases: readonly string[]) {
  return headers.findIndex((header) => aliases.includes(header.trim()))
}

function getCell(row: string[], index: number) {
  return index >= 0 ? (row[index] ?? '').trim() : ''
}

function parseNumeric(value: string) {
  if (!value.trim()) return null
  const parsed = Number(value.replaceAll(',', ''))
  return Number.isFinite(parsed) ? parsed : null
}

export function parseLibreCsv(text: string, fileName?: string): ParsedLibreCsv {
  const parsed = Papa.parse(text, {
    skipEmptyLines: false,
  })

  const rows = (parsed.data as string[][]).filter((row: string[]) => row.some((cell: string) => cell?.trim()))
  if (rows.length < 3) {
    throw new Error('CSV에 필요한 헤더 또는 데이터 행이 부족합니다.')
  }

  const metadataRow = rows[0]
  const headerRow = rows[1].map((cell: string) => cell.trim())

  const deviceTimestampIndex = findHeaderIndex(headerRow, HEADER_ALIASES.deviceTimestamp)
  const recordTypeIndex = findHeaderIndex(headerRow, HEADER_ALIASES.recordType)

  if (deviceTimestampIndex === -1 || recordTypeIndex === -1) {
    throw new Error('Libre CSV 헤더를 인식하지 못했습니다. 장치 타임스탬프/기록 유형 컬럼을 확인해주세요.')
  }

  const headerIndexes = {
    device: findHeaderIndex(headerRow, HEADER_ALIASES.device),
    serialNumber: findHeaderIndex(headerRow, HEADER_ALIASES.serialNumber),
    deviceTimestamp: deviceTimestampIndex,
    recordType: recordTypeIndex,
    historicalGlucose: findHeaderIndex(headerRow, HEADER_ALIASES.historicalGlucose),
    scanGlucose: findHeaderIndex(headerRow, HEADER_ALIASES.scanGlucose),
    stripGlucose: findHeaderIndex(headerRow, HEADER_ALIASES.stripGlucose),
    note: findHeaderIndex(headerRow, HEADER_ALIASES.note),
    carbs: findHeaderIndex(headerRow, HEADER_ALIASES.carbs),
    rapidInsulinUnits: findHeaderIndex(headerRow, HEADER_ALIASES.rapidInsulinUnits),
    longInsulinUnits: findHeaderIndex(headerRow, HEADER_ALIASES.longInsulinUnits),
  }

  const rawRows = rows.slice(2).map((row: string[], index: number) => ({
    index,
    device: getCell(row, headerIndexes.device),
    serialNumber: getCell(row, headerIndexes.serialNumber),
    deviceTimestamp: getCell(row, headerIndexes.deviceTimestamp),
    recordType: getCell(row, headerIndexes.recordType),
    historicalGlucose: parseNumeric(getCell(row, headerIndexes.historicalGlucose)),
    scanGlucose: parseNumeric(getCell(row, headerIndexes.scanGlucose)),
    stripGlucose: parseNumeric(getCell(row, headerIndexes.stripGlucose)),
    carbs: parseNumeric(getCell(row, headerIndexes.carbs)),
    rapidInsulinUnits: parseNumeric(getCell(row, headerIndexes.rapidInsulinUnits)),
    longInsulinUnits: parseNumeric(getCell(row, headerIndexes.longInsulinUnits)),
    note: getCell(row, headerIndexes.note),
  }))

  const metadata: CsvMetadata = {
    reportTitle: metadataRow[0]?.trim() || 'Libre CSV',
    generatedAt: metadataRow[2]?.trim(),
    creator: metadataRow[4]?.trim(),
    fileName,
  }

  return {
    metadata,
    rawRows,
  }
}
