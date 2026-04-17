import type { GlucoseMetrics, GlucosePoint } from '../types'

export function deriveGlucoseMetrics(points: GlucosePoint[]): GlucoseMetrics {
  if (points.length === 0) {
    return {
      pointCount: 0,
      averageMgdl: null,
      medianMgdl: null,
      minMgdl: null,
      maxMgdl: null,
      lowCount: 0,
      highCount: 0,
      inRangeCount: 0,
      lowRatio: null,
      inRangeRatio: null,
      highRatio: null,
      lastPoint: null,
    }
  }

  const values = points.map((point) => point.mgdl)
  const sortedValues = [...values].sort((left, right) => left - right)
  const total = values.reduce((sum, value) => sum + value, 0)
  const middleIndex = Math.floor(sortedValues.length / 2)
  const medianMgdl =
    sortedValues.length % 2 === 0
      ? Number(((sortedValues[middleIndex - 1]! + sortedValues[middleIndex]!) / 2).toFixed(1))
      : sortedValues[middleIndex]!
  const lowCount = values.filter((value) => value < 70).length
  const inRangeCount = values.filter((value) => value >= 70 && value <= 140).length
  const highCount = values.filter((value) => value > 140).length

  return {
    pointCount: points.length,
    averageMgdl: Number((total / points.length).toFixed(1)),
    medianMgdl,
    minMgdl: Math.min(...values),
    maxMgdl: Math.max(...values),
    lowCount,
    highCount,
    inRangeCount,
    lowRatio: Number(((lowCount / points.length) * 100).toFixed(1)),
    inRangeRatio: Number(((inRangeCount / points.length) * 100).toFixed(1)),
    highRatio: Number(((highCount / points.length) * 100).toFixed(1)),
    lastPoint: points.at(-1) ?? null,
  }
}
