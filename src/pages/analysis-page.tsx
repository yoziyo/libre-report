import { lazy, Suspense } from 'react'
import { Seo } from '../components/seo'
import { useGlucoseAnalysis } from '../features/glucose/hooks/use-glucose-analysis'
import { EmptyState } from '../features/glucose/components/empty-state'
import { ErrorState } from '../features/glucose/components/error-state'
import { FilterSummary } from '../features/glucose/components/filter-summary'
import { FiltersToolbar } from '../features/glucose/components/filters-toolbar'
import { GlucoseRecordsTable } from '../features/glucose/components/glucose-records-table'
import { KpiStrip } from '../features/glucose/components/kpi-strip'
import { LoadingState } from '../features/glucose/components/loading-state'
import { MealInsightPanel } from '../features/glucose/components/meal-insight-panel'
import { PointDetailPanel } from '../features/glucose/components/point-detail-panel'
import { SupportingInsights } from '../features/glucose/components/supporting-insights'
import { UploadPanel } from '../features/glucose/components/upload-panel'
import { EventSummaryPanel } from '../features/glucose/components/event-summary-panel'

const GlucoseTrendChart = lazy(() =>
  import('../features/glucose/components/glucose-trend-chart').then((module) => ({
    default: module.GlucoseTrendChart,
  })),
)
function parseThreshold(value: string) {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : null
}

export default function AnalysisPage() {
  const {
    status,
    dataset,
    filters,
    error,
    rangePoints,
    filteredPoints,
    visibleEvents,
    metrics,
    selectedPoint,
    selectedEvent,
    loadFile,
    onFilterChange,
    resetFilters,
    setSelectedPoint,
    setSelectedEvent,
  } = useGlucoseAnalysis()

  const analysisSeo = (
    <Seo
      title="Libre CSV 시간 기반 혈당 분석"
      description="Libre CSV를 업로드해 시간 기반 혈당 추이, 수치 기록, 메모를 한 페이지에서 빠르게 탐색하고 필터링합니다."
      jsonLd={{
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Libre CSV 분석기',
        applicationCategory: 'HealthApplication',
        operatingSystem: 'Web Browser',
        description:
          'Libre CSV를 업로드해 시간 기반 혈당 추이, 수치 기록, 메모를 한 페이지에서 분석하는 웹 애플리케이션',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        featureList: [
          'CSV 업로드 후 시간 기반 혈당 추이 확인',
          '날짜 범위 및 threshold 필터',
          '정확한 혈당 수치 기록 테이블',
          '메모 기반 이벤트 정리',
        ],
      }}
    />
  )

  if (status === 'loading') {
    return (
      <>
        {analysisSeo}
        <main className="flex min-h-screen items-center justify-center px-4 py-8 md:px-6">
          <div className="w-full max-w-3xl">
            <LoadingState fullscreen />
          </div>
        </main>
      </>
    )
  }

  if (!dataset && status !== 'ready') {
    return (
      <>
        {analysisSeo}
        <main className="flex min-h-screen items-center justify-center px-4 py-8 md:px-6">
          <div className="w-full max-w-5xl space-y-6">
            <UploadPanel
              onFileSelect={loadFile}
              isLoading={false}
              fullscreen
            />
            {status === 'error' && error ? <ErrorState message={error} /> : null}
          </div>
        </main>
      </>
    )
  }

  return (
    <main className="mx-auto flex w-full max-w-[1480px] flex-col gap-8 px-4 py-6 md:px-6 md:py-8 xl:px-8">
      {analysisSeo}
      {dataset && status === 'ready' ? (
        <>
          <FiltersToolbar filters={filters} onChange={onFilterChange} onReset={resetFilters} />
          <KpiStrip metrics={metrics} />
          <FilterSummary
            filters={filters}
            totalPoints={rangePoints.length}
            visiblePoints={filteredPoints.length}
          />

          {filteredPoints.length === 0 ? (
            <section className="grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
              <EmptyState onReset={resetFilters} />
              <EventSummaryPanel
                events={visibleEvents}
                selectedEventId={selectedEvent?.id ?? null}
                onSelectEvent={setSelectedEvent}
              />
            </section>
          ) : (
            <>
              <section className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_360px]">
                <Suspense fallback={<LoadingState />}>
                  <GlucoseTrendChart
                    points={filteredPoints}
                    rangePoints={rangePoints}
                    threshold={parseThreshold(filters.threshold)}
                    selectedPoint={selectedPoint}
                    onActivePoint={setSelectedPoint}
                  />
                </Suspense>
                <PointDetailPanel point={selectedPoint} />
              </section>

              <section className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
                <GlucoseRecordsTable
                  points={filteredPoints}
                  selectedPointId={selectedPoint?.id ?? null}
                  onSelectPoint={setSelectedPoint}
                />
                <EventSummaryPanel
                  events={visibleEvents}
                  selectedEventId={selectedEvent?.id ?? null}
                  onSelectEvent={setSelectedEvent}
                />
              </section>

              <MealInsightPanel events={visibleEvents} />

              <SupportingInsights points={rangePoints} />
            </>
          )}
        </>
      ) : null}
    </main>
  )
}
