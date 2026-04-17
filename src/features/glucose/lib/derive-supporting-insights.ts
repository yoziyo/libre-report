import type { GlucosePoint } from '../types'

export interface DailyRangePoint {
  dateLabel: string
  averageMgdl: number
  minMgdl: number
  maxMgdl: number
}

export interface HeatmapCell {
  hour: number
  averageMgdl: number | null
}

export interface HeatmapRow {
  dateLabel: string
  cells: HeatmapCell[]
}

export interface SupportingInsights {
  dailyRanges: DailyRangePoint[]
  heatmapRows: HeatmapRow[]
  heatMin: number | null
  heatMax: number | null
}

export function deriveSupportingInsights(points: GlucosePoint[]): SupportingInsights {
  if (points.length === 0) {
    return {
      dailyRanges: [],
      heatmapRows: [],
      heatMin: null,
      heatMax: null,
    }
  }

  const grouped = new Map<
    string,
    {
      values: number[]
      hourly: Map<number, number[]>
    }
  >()

  points.forEach((point) => {
    const day = point.dateLabel
    const hour = point.timestamp.getHours()
    const dayEntry = grouped.get(day) ?? { values: [], hourly: new Map<number, number[]>() }
    dayEntry.values.push(point.mgdl)
    const hourValues = dayEntry.hourly.get(hour) ?? []
    hourValues.push(point.mgdl)
    dayEntry.hourly.set(hour, hourValues)
    grouped.set(day, dayEntry)
  })

  const days = Array.from(grouped.keys()).sort()

  const dailyRanges = days.map((day) => {
    const values = grouped.get(day)!.values
    const averageMgdl = Number(
      (values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1),
    )
    return {
      dateLabel: day,
      averageMgdl,
      minMgdl: Math.min(...values),
      maxMgdl: Math.max(...values),
    }
  })

  const heatmapRows = days.map((day) => {
    const hourly = grouped.get(day)!.hourly
    return {
      dateLabel: day,
      cells: Array.from({ length: 24 }, (_, hour) => {
        const values = hourly.get(hour)
        if (!values || values.length === 0) {
          return { hour, averageMgdl: null }
        }
        return {
          hour,
          averageMgdl: Number(
            (values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1),
          ),
        }
      }),
    }
  })

  const heatValues = heatmapRows.flatMap((row) =>
    row.cells
      .map((cell) => cell.averageMgdl)
      .filter((value): value is number => value !== null),
  )

  return {
    dailyRanges,
    heatmapRows,
    heatMin: heatValues.length > 0 ? Math.min(...heatValues) : null,
    heatMax: heatValues.length > 0 ? Math.max(...heatValues) : null,
  }
}
