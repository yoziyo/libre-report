import { AlertTriangle, RotateCcw } from 'lucide-react'
import { Button } from '../../../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'

export function ErrorState({ message }: { message: string }) {
  return (
    <Card className="border-accent/30 bg-accent-soft/60">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <AlertTriangle className="size-4 text-accent" />
          CSV를 읽지 못했습니다
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm leading-[1.7] text-foreground/90">{message}</p>
        <div className="rounded-[var(--radius-sm)] border border-border bg-background px-4 py-3">
          <p className="text-sm font-semibold text-headline">복구 가이드</p>
          <p className="mt-1 text-sm leading-[1.7] text-muted-foreground">
            다른 CSV를 다시 업로드해보세요. Libre 기본 헤더(장치 타임스탬프 / 기록 유형 / 혈당 컬럼)가 유지된 내보내기인지 확인하면 복구가 가장 빠릅니다.
          </p>
        </div>
        <Button variant="secondary" className="pointer-events-none">
          <RotateCcw className="size-4" />
          다른 CSV 다시 업로드
        </Button>
      </CardContent>
    </Card>
  )
}
