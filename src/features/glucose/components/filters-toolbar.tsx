import type { ReactNode } from 'react'
import { FilterX } from 'lucide-react'
import { Button } from '../../../components/ui/button'
import { Card, CardContent } from '../../../components/ui/card'
import { Checkbox } from '../../../components/ui/checkbox'
import { Input } from '../../../components/ui/input'
import type { AnalysisFilters } from '../types'

export function FiltersToolbar({
  filters,
  onChange,
  onReset,
}: {
  filters: AnalysisFilters
  onChange: (patch: Partial<AnalysisFilters>) => void
  onReset: () => void
}) {
  return (
    <Card>
      <CardContent className="pt-5">
        <div className="flex flex-wrap items-end gap-3">
          <FieldBlock label="시작 날짜" htmlFor="filter-from" compact>
            <Input
              id="filter-from"
              type="date"
              className="h-9 min-w-[150px] px-2.5"
              value={filters.from}
              onChange={(event) => onChange({ from: event.target.value })}
            />
          </FieldBlock>
          <FieldBlock label="종료 날짜" htmlFor="filter-to" compact>
            <Input
              id="filter-to"
              type="date"
              className="h-9 min-w-[150px] px-2.5"
              value={filters.to}
              onChange={(event) => onChange({ to: event.target.value })}
            />
          </FieldBlock>
          <FieldBlock label="임계값" htmlFor="filter-threshold" compact>
            <Input
              id="filter-threshold"
              type="number"
              min="0"
              inputMode="numeric"
              placeholder="예: 140"
              className="h-9 w-[120px] px-2.5"
              value={filters.threshold}
              onChange={(event) => onChange({ threshold: event.target.value })}
            />
          </FieldBlock>

          <div className="flex flex-wrap items-center gap-3">
            <SeriesCheckbox
              id="series-historical"
              checked={filters.includeHistorical}
              label="자동 기록"
              onChange={(checked) => onChange({ includeHistorical: checked })}
            />
            <SeriesCheckbox
              id="series-scan"
              checked={filters.includeScan}
              label="직접 확인"
              onChange={(checked) => onChange({ includeScan: checked })}
            />
          </div>

          <div className="ml-auto flex items-end">
            <Button variant="ghost" onClick={onReset} aria-label="필터 초기화" className="h-9 px-3">
              <FilterX className="size-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function FieldBlock({
  label,
  htmlFor,
  children,
  compact = false,
}: {
  label: string
  htmlFor: string
  children: ReactNode
  compact?: boolean
}) {
  return (
    <div className={compact ? 'space-y-1' : 'space-y-2'}>
      <label
        htmlFor={htmlFor}
        className="block text-[12px] font-bold uppercase tracking-[0.03em] text-muted-foreground"
      >
        {label}
      </label>
      {children}
    </div>
  )
}

function SeriesCheckbox({
  id,
  checked,
  label,
  onChange,
}: {
  id: string
  checked: boolean
  label: string
  onChange: (checked: boolean) => void
}) {
  return (
    <label
      className="inline-flex cursor-pointer items-center gap-3 rounded-[var(--radius-sm)] border border-border bg-background px-3 py-2 text-sm text-foreground transition-colors duration-200 hover:border-accent/40 hover:bg-muted/40"
    >
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={(nextChecked) => onChange(Boolean(nextChecked))}
      />
      <span className="font-medium">{label}</span>
    </label>
  )
}
