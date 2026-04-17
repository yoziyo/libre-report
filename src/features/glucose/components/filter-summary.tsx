import { Badge } from '../../../components/ui/badge'
import { Card, CardContent } from '../../../components/ui/card'
import { getSourceLabel } from '../lib/display-labels'
import type { AnalysisFilters } from '../types'

export function FilterSummary({
  filters,
  totalPoints,
  visiblePoints,
}: {
  filters: AnalysisFilters
  totalPoints: number
  visiblePoints: number
}) {
  const activeSeries = [
    filters.includeHistorical ? getSourceLabel('historical') : null,
    filters.includeScan ? getSourceLabel('scan') : null,
  ].filter(Boolean)

  return (
    <Card className="border-border/80 bg-muted/20 shadow-none">
      <CardContent className="flex flex-col gap-3 pt-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.03em] text-muted-foreground">
            활성 필터
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Badge variant="outline" className="bg-background/70">
              {filters.from || '시작 제한 없음'} → {filters.to || '종료 제한 없음'}
            </Badge>
            <Badge variant="outline" className="bg-background/70">
              {filters.threshold ? `${filters.threshold} mg/dL 이상` : '임계값 없음'}
            </Badge>
            <Badge variant="outline" className="bg-background/70">
              {activeSeries.length > 0 ? activeSeries.join(' + ') : '유형 없음'}
            </Badge>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline">총 {totalPoints} 포인트</Badge>
          <Badge variant="outline" className="border-accent/15 bg-accent-soft/40 text-foreground">
            현재 {visiblePoints} 포인트
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
