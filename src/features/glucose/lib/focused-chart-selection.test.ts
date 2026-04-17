import { describe, expect, it } from 'vitest'
import {
  findNearestTimestampGroup,
  groupPointsByTimestamp,
  pickPointFromFocusedGroupByY,
} from './focused-chart-selection'

const points = [
  { id: 'a', timestampMs: 1000, pixelY: 40 },
  { id: 'b', timestampMs: 2000, pixelY: 70 },
  { id: 'c', timestampMs: 2000, pixelY: 110 },
  { id: 'd', timestampMs: 4000, pixelY: 55 },
]

describe('focused chart selection helpers', () => {
  it('groups points by timestamp in ascending order', () => {
    const groups = groupPointsByTimestamp(points)

    expect(groups.map((group) => [group.timestampMs, group.points.map((point) => point.id)])).toEqual([
      [1000, ['a']],
      [2000, ['b', 'c']],
      [4000, ['d']],
    ])
  })

  it('finds the nearest timestamp group for the focused axis line', () => {
    const groups = groupPointsByTimestamp(points)

    expect(findNearestTimestampGroup(groups, 900)?.timestampMs).toBe(1000)
    expect(findNearestTimestampGroup(groups, 2600)?.timestampMs).toBe(2000)
    expect(findNearestTimestampGroup(groups, 3800)?.timestampMs).toBe(4000)
  })

  it('returns the only point in a focused group regardless of click y', () => {
    const selected = pickPointFromFocusedGroupByY({
      points: [points[0]!],
      clickY: 220,
      getPixelY: (point) => point.pixelY,
    })

    expect(selected?.id).toBe('a')
  })

  it('chooses the point closest in y when the focused group has duplicates', () => {
    const selected = pickPointFromFocusedGroupByY({
      points: [points[1]!, points[2]!],
      clickY: 104,
      getPixelY: (point) => point.pixelY,
    })

    expect(selected?.id).toBe('c')
  })
})
