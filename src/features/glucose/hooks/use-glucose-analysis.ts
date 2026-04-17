import { useCallback, useEffect, useMemo, useState } from 'react'
import { deriveGlucoseMetrics } from '../lib/derive-glucose-metrics'
import { deriveNoteEvents } from '../lib/derive-note-events'
import { filterEventsByRange, filterGlucosePoints, formatDateInput } from '../lib/filter-glucose-data'
import { normalizeLibreRecords } from '../lib/normalize-libre-records'
import { parseLibreCsv } from '../lib/parse-libre-csv'
import { findLinkedEventForPoint, findLinkedPointForEvent } from '../lib/selection-links'
import type { AnalysisDataset, AnalysisFilters, GlucosePoint, NoteEvent } from '../types'

const DEFAULT_FILTERS: AnalysisFilters = {
  from: '',
  to: '',
  threshold: '',
  includeHistorical: true,
  includeScan: true,
}

async function resolveCsvText(file: File) {
  return file.text()
}

export function useGlucoseAnalysis() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle')
  const [dataset, setDataset] = useState<AnalysisDataset | null>(null)
  const [filters, setFilters] = useState<AnalysisFilters>(DEFAULT_FILTERS)
  const [debouncedFields, setDebouncedFields] = useState<Pick<AnalysisFilters, 'from' | 'to' | 'threshold'>>({
    from: DEFAULT_FILTERS.from,
    to: DEFAULT_FILTERS.to,
    threshold: DEFAULT_FILTERS.threshold,
  })
  const [error, setError] = useState<string | null>(null)
  const [selectedPointId, setSelectedPointId] = useState<string | null>(null)
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null)

  const ingestCsvText = useCallback(async (text: string, fileName?: string) => {
    setStatus('loading')
    setError(null)

    await new Promise((resolve) => window.setTimeout(resolve, 180))

    try {
      const { metadata, rawRows } = parseLibreCsv(text, fileName)
      const normalized = normalizeLibreRecords(rawRows)
      const events = deriveNoteEvents(rawRows, normalized.points)
      const nextDataset: AnalysisDataset = {
        metadata,
        rawRows,
        points: normalized.points,
        events,
        minTimestampMs: normalized.minTimestampMs,
        maxTimestampMs: normalized.maxTimestampMs,
      }

      setDataset(nextDataset)
      setFilters({
        ...DEFAULT_FILTERS,
        from: formatDateInput(nextDataset.minTimestampMs),
        to: formatDateInput(nextDataset.maxTimestampMs),
      })
      setDebouncedFields({
        from: formatDateInput(nextDataset.minTimestampMs),
        to: formatDateInput(nextDataset.maxTimestampMs),
        threshold: DEFAULT_FILTERS.threshold,
      })
      setSelectedPointId(null)
      setSelectedEventId(null)
      setStatus('ready')
    } catch (caughtError) {
      setStatus('error')
      setDataset(null)
      setSelectedPointId(null)
      setSelectedEventId(null)
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : 'CSV를 분석하는 중 알 수 없는 문제가 발생했습니다.',
      )
    }
  }, [])

  const loadFile = useCallback(
    async (file: File) => {
      const text = await resolveCsvText(file)
      await ingestCsvText(text, file.name)
    },
    [ingestCsvText],
  )

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedFields({
        from: filters.from,
        to: filters.to,
        threshold: filters.threshold,
      })
    }, 220)

    return () => {
      window.clearTimeout(timeoutId)
    }
  }, [filters.from, filters.to, filters.threshold])

  const appliedFilters = useMemo<AnalysisFilters>(
    () => ({
      from: debouncedFields.from,
      to: debouncedFields.to,
      threshold: debouncedFields.threshold,
      includeHistorical: filters.includeHistorical,
      includeScan: filters.includeScan,
    }),
    [
      debouncedFields.from,
      debouncedFields.threshold,
      debouncedFields.to,
      filters.includeHistorical,
      filters.includeScan,
    ],
  )

  const rangePoints = useMemo(
    () => (dataset ? filterGlucosePoints(dataset.points, appliedFilters, { ignoreThreshold: true }) : []),
    [appliedFilters, dataset],
  )
  const filteredPoints = useMemo(
    () => (dataset ? filterGlucosePoints(dataset.points, appliedFilters) : []),
    [appliedFilters, dataset],
  )
  const visibleEvents = useMemo(
    () => (dataset ? filterEventsByRange(dataset.events, appliedFilters) : []),
    [appliedFilters, dataset],
  )
  const metrics = useMemo(() => deriveGlucoseMetrics(filteredPoints), [filteredPoints])

  const selectedPoint = useMemo(() => {
    if (filteredPoints.length === 0) return null
    const directMatch = filteredPoints.find((point) => point.id === selectedPointId)
    if (directMatch) return directMatch

    const selectedEvent = visibleEvents.find((event) => event.id === selectedEventId)
    if (selectedEvent) {
      return findLinkedPointForEvent(selectedEvent, filteredPoints)
    }

    return null
  }, [filteredPoints, selectedEventId, selectedPointId, visibleEvents])

  const selectedEvent = useMemo(() => {
    if (visibleEvents.length === 0) return null
    const directMatch = visibleEvents.find((event) => event.id === selectedEventId)
    if (directMatch) return directMatch
    if (!selectedPoint) return null

    return findLinkedEventForPoint(selectedPoint, visibleEvents)
  }, [selectedEventId, selectedPoint, visibleEvents])



  const onFilterChange = useCallback(
    (patch: Partial<AnalysisFilters>) => {
      setFilters((current) => ({ ...current, ...patch }))
    },
    [],
  )

  const setSelectedPoint = useCallback((point: GlucosePoint | null) => {
    const nextId = point?.id ?? null
    setSelectedPointId((current) => (current === nextId ? current : nextId))
    setSelectedEventId((current) => {
      const nextEventId = point ? findLinkedEventForPoint(point, visibleEvents)?.id ?? null : null
      return current === nextEventId ? current : nextEventId
    })
  }, [visibleEvents])

  const setSelectedEvent = useCallback((event: NoteEvent | null) => {
    const nextId = event?.id ?? null
    setSelectedEventId((current) => (current === nextId ? current : nextId))
    setSelectedPointId((current) => {
      const nextPointId = event ? findLinkedPointForEvent(event, filteredPoints)?.id ?? null : null
      return current === nextPointId ? current : nextPointId
    })
  }, [filteredPoints])

  const resetFilters = useCallback(() => {
    const nextFilters = {
      ...DEFAULT_FILTERS,
      from: dataset ? formatDateInput(dataset.minTimestampMs) : '',
      to: dataset ? formatDateInput(dataset.maxTimestampMs) : '',
    }

    setFilters(nextFilters)
    setDebouncedFields({
      from: nextFilters.from,
      to: nextFilters.to,
      threshold: nextFilters.threshold,
    })
  }, [dataset])

  return {
    status,
    dataset,
    filters,
    error,
    rangePoints,
    filteredPoints,
    visibleEvents,
    metrics,
    selectedPoint,
    selectedEvent,
    loadFile,
    ingestCsvText,
    onFilterChange,
    resetFilters,
    setSelectedPoint,
    setSelectedEvent,
  }
}
