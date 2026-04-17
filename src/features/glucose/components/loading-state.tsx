import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { cn } from '../../../lib/utils'

export function LoadingState({ fullscreen = false }: { fullscreen?: boolean }) {
  return (
    <Card className={cn(fullscreen && 'overflow-hidden')}>
      <CardHeader className={cn(fullscreen && 'items-center text-center')}>
        <div className="mb-3 flex items-center justify-center">
          <div className="relative flex size-16 items-center justify-center rounded-full border border-border bg-background">
            <div className="absolute inset-0 rounded-full border-2 border-accent/25 animate-ping" />
            <div className="size-6 rounded-full bg-accent animate-pulse" />
          </div>
        </div>
        <CardTitle className={cn(fullscreen && 'text-3xl md:text-4xl')}>CSV를 분석하는 중입니다</CardTitle>
      </CardHeader>
      <CardContent className={cn('space-y-3', fullscreen && 'space-y-4')}>
        <div className="h-3 animate-pulse rounded-full bg-muted" />
        <div className="h-3 w-[82%] animate-pulse rounded-full bg-muted" />
        <div className="h-3 w-[66%] animate-pulse rounded-full bg-muted" />
        {fullscreen ? (
          <p className="pt-2 text-center text-sm leading-[1.7] text-muted-foreground">
            날짜와 시간, 혈당값, 메모 기반 이벤트를 정리해서 화면을 준비하고 있습니다.
          </p>
        ) : null}
      </CardContent>
    </Card>
  )
}
