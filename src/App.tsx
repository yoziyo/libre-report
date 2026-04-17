import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

const AnalysisPage = lazy(() => import('./pages/analysis-page'))
const ShowcasePage = lazy(() => import('./pages/showcase-page'))

const routerBasename = (() => {
  const baseUrl = import.meta.env.BASE_URL ?? '/'
  const normalized = baseUrl.replace(/\/+$/, '')
  return normalized || undefined
})()

function App() {
  return (
    <BrowserRouter basename={routerBasename}>
      <div className="min-h-screen bg-background text-foreground">
        <Suspense
          fallback={
            <main className="flex min-h-screen items-center justify-center px-4 py-8">
              <div className="w-full max-w-xl rounded-[var(--radius-lg)] border border-border bg-card px-6 py-8 text-center text-sm text-muted-foreground shadow-[var(--shadow-subtle)]">
                페이지를 준비하는 중입니다...
              </div>
            </main>
          }
        >
          <Routes>
            <Route path="/" element={<AnalysisPage />} />
            <Route path="/showcase" element={<ShowcasePage />} />
          </Routes>
        </Suspense>
      </div>
    </BrowserRouter>
  )
}

export default App
