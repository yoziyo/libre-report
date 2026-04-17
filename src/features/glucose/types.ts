export type GlucoseSource = 'historical' | 'scan'
export type EventTag = 'meal' | 'exercise' | 'fingerstick' | 'fasting' | 'note'

export interface CsvMetadata {
  reportTitle?: string
  generatedAt?: string
  creator?: string
  fileName?: string
}

export interface LibreCsvRow {
  index: number
  device?: string
  serialNumber?: string
  deviceTimestamp: string
  recordType: string
  historicalGlucose: number | null
  scanGlucose: number | null
  stripGlucose: number | null
  carbs: number | null
  rapidInsulinUnits: number | null
  longInsulinUnits: number | null
  note: string
}

export interface GlucosePoint {
  id: string
  rowIndex: number
  source: GlucoseSource
  timestamp: Date
  timestampMs: number
  timestampLabel: string
  dateLabel: string
  timeLabel: string
  mgdl: number
  note: string
  recordType: string
}

export interface EventWindowSummary {
  minutes: 30 | 60 | 120
  endMgdl: number | null
  deltaMgdl: number | null
  peakMgdl: number | null
  peakDeltaMgdl: number | null
  pointCount: number
}

export interface NoteEvent {
  id: string
  rowIndex: number
  timestamp: Date
  timestampMs: number
  timestampLabel: string
  note: string
  notePreview: string
  tags: EventTag[]
  baselineMgdl: number | null
  peakMgdl: number | null
  windows: EventWindowSummary[]
}

export interface AnalysisDataset {
  metadata: CsvMetadata
  rawRows: LibreCsvRow[]
  points: GlucosePoint[]
  events: NoteEvent[]
  minTimestampMs: number | null
  maxTimestampMs: number | null
}

export interface AnalysisFilters {
  from: string
  to: string
  threshold: string
  includeHistorical: boolean
  includeScan: boolean
}

export interface GlucoseMetrics {
  pointCount: number
  averageMgdl: number | null
  medianMgdl: number | null
  minMgdl: number | null
  maxMgdl: number | null
  lowCount: number
  inRangeCount: number
  highCount: number
  lowRatio: number | null
  inRangeRatio: number | null
  highRatio: number | null
  lastPoint: GlucosePoint | null
}
