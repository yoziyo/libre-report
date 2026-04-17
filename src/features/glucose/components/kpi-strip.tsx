import { Activity, Gauge, Minus, TriangleAlert, Waves, Zap } from 'lucide-react'
import { Card, CardContent } from '../../../components/ui/card'
import type { GlucoseMetrics } from '../types'

function formatRatio(value: number | null) {
  return value !== null ? `${value}%` : '—'
}

export function KpiStrip({ metrics }: { metrics: GlucoseMetrics }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      <MetricCard
        icon={Activity}
        label="평균 혈당"
        value={metrics.averageMgdl !== null ? `${metrics.averageMgdl} mg/dL` : '—'}
        helper="현재 범위 평균"
      />
      <MetricCard
        icon={Gauge}
        label="중앙값"
        value={metrics.medianMgdl !== null ? `${metrics.medianMgdl} mg/dL` : '—'}
        helper="정렬 기준 중앙값"
      />
      <MetricCard
        icon={Minus}
        label="최저-최고"
        value={
          metrics.minMgdl !== null && metrics.maxMgdl !== null
            ? `${metrics.minMgdl}–${metrics.maxMgdl}`
            : '—'
        }
        helper="mg/dL 범위"
      />
      <MetricCard
        icon={TriangleAlert}
        label="저혈당 비중"
        value={formatRatio(metrics.lowRatio)}
        helper={`70 미만 · ${metrics.lowCount}개`}
      />
      <MetricCard
        icon={Waves}
        label="기준구간 비중"
        value={formatRatio(metrics.inRangeRatio)}
        helper={`70–140 · ${metrics.inRangeCount}개`}
      />
      <MetricCard
        icon={Zap}
        label="고혈당 비중"
        value={formatRatio(metrics.highRatio)}
        helper={`140 초과 · ${metrics.highCount}개`}
      />
    </div>
  )
}

function MetricCard({
  icon: Icon,
  label,
  value,
  helper,
}: {
  icon: typeof Activity
  label: string
  value: string
  helper: string
}) {
  return (
    <Card>
      <CardContent className="pt-5">
        <div className="mb-2 flex items-center gap-2 text-muted-foreground">
          <Icon className="size-4" />
          <p className="text-[13px] font-bold uppercase tracking-[0.03em]">{label}</p>
        </div>
        <p className="text-3xl font-bold tracking-[-0.03em] text-headline">{value}</p>
        <p className="mt-2 text-sm leading-[1.6] text-muted-foreground">{helper}</p>
      </CardContent>
    </Card>
  )
}
