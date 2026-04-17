import { Badge } from '../../../components/ui/badge'

export function ChartLegend() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge variant="solid">자동 기록 혈당</Badge>
      <Badge variant="outline">직접 확인 혈당</Badge>
      <Badge variant="orange">메모 이벤트는 별도 패널</Badge>
      <Badge variant="highlight">임계값</Badge>
    </div>
  )
}
