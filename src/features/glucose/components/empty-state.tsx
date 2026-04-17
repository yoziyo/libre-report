import { SearchX } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'

export function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <SearchX className="size-4" />
          조건에 맞는 혈당 포인트가 없습니다
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-sm leading-[1.7] text-muted-foreground">
          현재 날짜 범위나 threshold 조건 때문에 결과가 비어 있습니다. 필터를 완화하거나 초기화해보세요.
        </p>
        <Button variant="secondary" onClick={onReset}>
          필터 초기화
        </Button>
      </CardContent>
    </Card>
  )
}
