export interface TimestampPoint {
  id: string
  timestampMs: number
}

export interface TimestampPointGroup<TPoint extends TimestampPoint> {
  timestampMs: number
  points: TPoint[]
}

export function groupPointsByTimestamp<TPoint extends TimestampPoint>(points: TPoint[]) {
  const groups = new Map<number, TPoint[]>()

  for (const point of points) {
    const bucket = groups.get(point.timestampMs)
    if (bucket) {
      bucket.push(point)
      continue
    }
    groups.set(point.timestampMs, [point])
  }

  return Array.from(groups.entries())
    .sort((left, right) => left[0] - right[0])
    .map(([timestampMs, groupedPoints]) => ({
      timestampMs,
      points: groupedPoints,
    }))
}

export function findNearestTimestampGroup<TPoint extends TimestampPoint>(
  groups: TimestampPointGroup<TPoint>[],
  targetTimestampMs: number,
) {
  if (groups.length === 0 || !Number.isFinite(targetTimestampMs)) {
    return null
  }

  let low = 0
  let high = groups.length - 1

  while (low <= high) {
    const middle = Math.floor((low + high) / 2)
    const candidate = groups[middle]
    if (!candidate) break

    if (candidate.timestampMs === targetTimestampMs) {
      return candidate
    }

    if (candidate.timestampMs < targetTimestampMs) {
      low = middle + 1
    } else {
      high = middle - 1
    }
  }

  const before = groups[high]
  const after = groups[low]

  if (!before) return after ?? null
  if (!after) return before

  return Math.abs(before.timestampMs - targetTimestampMs) <=
    Math.abs(after.timestampMs - targetTimestampMs)
    ? before
    : after
}

export function pickPointFromFocusedGroupByY<TPoint extends object>({
  points,
  clickY,
  getPixelY,
}: {
  points: TPoint[]
  clickY: number
  getPixelY: (point: TPoint) => number | null
}) {
  if (points.length === 0) return null
  const firstPoint = points[0]
  if (!firstPoint) return null
  if (points.length === 1) return firstPoint

  let selected = firstPoint
  let bestDistance = Math.abs(clickY - (getPixelY(selected) ?? clickY))

  for (const point of points.slice(1)) {
    const pixelY = getPixelY(point)
    if (pixelY === null) continue

    const distance = Math.abs(clickY - pixelY)
    if (distance < bestDistance) {
      selected = point
      bestDistance = distance
    }
  }

  return selected
}
