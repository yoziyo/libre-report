import { describe, expect, it } from 'vitest'
import { findNearestChartPoint, type ChartSelectablePoint } from './find-nearest-chart-point'

const historical: ChartSelectablePoint[] = [
  { id: 'h-1', x: 10, y: 50, source: 'historical' },
  { id: 'h-2', x: 110, y: 50, source: 'historical' },
]

const scan: ChartSelectablePoint[] = [
  { id: 's-1', x: 10, y: 82, source: 'scan' },
  { id: 's-2', x: 110, y: 82, source: 'scan' },
]

describe('findNearestChartPoint', () => {
  it('selects the nearest point directly when clicking close to a symbol', () => {
    const point = findNearestChartPoint({
      clickX: 14,
      clickY: 54,
      series: [historical, scan],
    })

    expect(point?.id).toBe('h-1')
  })

  it('treats line clicks as a point selection', () => {
    const point = findNearestChartPoint({
      clickX: 64,
      clickY: 53,
      series: [historical],
    })

    expect(point?.id).toBe('h-2')
  })

  it('prefers the series whose line is closer to the mouse when lines overlap in x', () => {
    const point = findNearestChartPoint({
      clickX: 64,
      clickY: 76,
      series: [historical, scan],
    })

    expect(point?.id).toBe('s-2')
  })

  it('returns null when the click is outside the selection tolerance', () => {
    const point = findNearestChartPoint({
      clickX: 64,
      clickY: 130,
      series: [historical, scan],
    })

    expect(point).toBeNull()
  })

  it('selects a lone point on the same vertical line even when the y distance is far', () => {
    const point = findNearestChartPoint({
      clickX: 12,
      clickY: 210,
      series: [[{ id: 'only', x: 10, y: 50, source: 'scan' }]],
    })

    expect(point?.id).toBe('only')
  })

  it('does not select a lone point when the click is far from its vertical line', () => {
    const point = findNearestChartPoint({
      clickX: 80,
      clickY: 210,
      series: [[{ id: 'only', x: 10, y: 50, source: 'scan' }]],
    })

    expect(point).toBeNull()
  })

  it('uses the closest y value when multiple points share the same vertical line', () => {
    const point = findNearestChartPoint({
      clickX: 12,
      clickY: 76,
      series: [
        [
          { id: 'stack-top', x: 10, y: 40, source: 'historical' },
          { id: 'stack-bottom', x: 10, y: 84, source: 'scan' },
        ],
      ],
    })

    expect(point?.id).toBe('stack-bottom')
  })
})
