import type { GlucoseSource } from '../types'

export interface ChartSelectablePoint {
  id: string
  x: number
  y: number
  source: GlucoseSource
}

interface PointColumn {
  x: number
  points: ChartSelectablePoint[]
}

function distanceBetween(ax: number, ay: number, bx: number, by: number) {
  return Math.hypot(ax - bx, ay - by)
}

function distanceToSegment(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
) {
  const dx = bx - ax
  const dy = by - ay

  if (dx === 0 && dy === 0) {
    return distanceBetween(px, py, ax, ay)
  }

  const projection = ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)
  const t = Math.min(Math.max(projection, 0), 1)

  return distanceBetween(px, py, ax + t * dx, ay + t * dy)
}

function compareCandidate(
  current:
    | {
        point: ChartSelectablePoint
        hitDistance: number
        pointDistance: number
        mode: 'point' | 'line'
      }
    | null,
  next: {
    point: ChartSelectablePoint
    hitDistance: number
    pointDistance: number
    mode: 'point' | 'line'
  },
) {
  if (!current) return next
  if (next.hitDistance !== current.hitDistance) {
    return next.hitDistance < current.hitDistance ? next : current
  }
  if (next.pointDistance !== current.pointDistance) {
    return next.pointDistance < current.pointDistance ? next : current
  }
  if (next.mode !== current.mode) {
    return next.mode === 'point' ? next : current
  }
  return next.point.id < current.point.id ? next : current
}

export function findNearestChartPoint({
  clickX,
  clickY,
  series,
  pointHitRadius = 18,
  lineHitRadius = 14,
  columnHitRadius = 18,
  columnGroupingTolerance = 1,
}: {
  clickX: number
  clickY: number
  series: ChartSelectablePoint[][]
  pointHitRadius?: number
  lineHitRadius?: number
  columnHitRadius?: number
  columnGroupingTolerance?: number
}) {
  let best:
    | {
        point: ChartSelectablePoint
        hitDistance: number
        pointDistance: number
        mode: 'point' | 'line'
      }
    | null = null

  for (const points of series) {
    for (const point of points) {
      const pointDistance = distanceBetween(clickX, clickY, point.x, point.y)
      if (pointDistance <= pointHitRadius) {
        best = compareCandidate(best, {
          point,
          hitDistance: pointDistance,
          pointDistance,
          mode: 'point',
        })
      }
    }

    for (let index = 0; index < points.length - 1; index += 1) {
      const start = points[index]
      const end = points[index + 1]
      if (!start || !end) continue

      const hitDistance = distanceToSegment(clickX, clickY, start.x, start.y, end.x, end.y)
      if (hitDistance > lineHitRadius) continue

      const startDistance = distanceBetween(clickX, clickY, start.x, start.y)
      const endDistance = distanceBetween(clickX, clickY, end.x, end.y)
      const point = startDistance <= endDistance ? start : end

      best = compareCandidate(best, {
        point,
        hitDistance,
        pointDistance: Math.min(startDistance, endDistance),
        mode: 'line',
      })
    }
  }

  if (best) {
    return best.point
  }

  const columns = series.flat().reduce<PointColumn[]>((accumulator, point) => {
    const existing = accumulator.find(
      (column) => Math.abs(column.x - point.x) <= columnGroupingTolerance,
    )

    if (existing) {
      existing.points.push(point)
      return accumulator
    }

    accumulator.push({ x: point.x, points: [point] })
    return accumulator
  }, [])

  const columnCandidate = columns.reduce<
    | {
        point: ChartSelectablePoint
        xDistance: number
        yDistance: number
      }
    | null
  >((current, column) => {
    const xDistance = Math.abs(clickX - column.x)
    if (xDistance > columnHitRadius) {
      return current
    }

    const point =
      column.points.length === 1
        ? column.points[0]
        : column.points.reduce((nearest, candidate) => {
            const nearestDistance = Math.abs(clickY - nearest.y)
            const candidateDistance = Math.abs(clickY - candidate.y)
            return candidateDistance < nearestDistance ? candidate : nearest
          })

    const next = {
      point,
      xDistance,
      yDistance: Math.abs(clickY - point.y),
    }

    if (!current) return next
    if (next.xDistance !== current.xDistance) {
      return next.xDistance < current.xDistance ? next : current
    }
    if (next.yDistance !== current.yDistance) {
      return next.yDistance < current.yDistance ? next : current
    }
    return next.point.id < current.point.id ? next : current
  }, null)

  if (columnCandidate) {
    return columnCandidate.point
  }

  return null
}
