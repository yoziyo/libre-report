import { Clock3, GaugeCircle } from 'lucide-react'
import { Badge } from '../../../components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { getSourceLabel } from '../lib/display-labels'
import type { GlucosePoint } from '../types'

export function PointDetailPanel({ point }: { point: GlucosePoint | null }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-xl">선택한 포인트</CardTitle>
      </CardHeader>
      <CardContent>
        {point ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={point.source === 'historical' ? 'solid' : 'outline'}>
                {getSourceLabel(point.source)}
              </Badge>
              <Badge variant="highlight">{point.mgdl} mg/dL</Badge>
            </div>
            <DetailRow icon={Clock3} label="시각" value={point.timestampLabel} />
            <DetailRow icon={GaugeCircle} label="측정값" value={`${point.mgdl} mg/dL`} />
            <p className="text-sm leading-[1.7] text-muted-foreground">
              차트 hover와 별개로, 정확한 시각과 수치를 이 패널과 테이블에서 항상 읽을 수 있어야 합니다.
            </p>
          </div>
        ) : (
          <p className="text-sm leading-[1.7] text-muted-foreground">
            선택된 포인트가 없습니다. 차트, 수치 기록, 메모에서 항목을 선택해보세요.
          </p>
        )}
      </CardContent>
    </Card>
  )
}

function DetailRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Clock3
  label: string
  value: string
}) {
  return (
    <div className="rounded-[var(--radius-sm)] border border-border bg-background px-4 py-3">
      <div className="mb-1 flex items-center gap-2 text-muted-foreground">
        <Icon className="size-4" />
        <p className="text-[13px] font-bold uppercase tracking-[0.03em]">{label}</p>
      </div>
      <p className="text-sm font-semibold text-headline">{value}</p>
    </div>
  )
}
