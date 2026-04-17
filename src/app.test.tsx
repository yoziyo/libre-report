import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'
import malformedCsv from './features/glucose/__fixtures__/libre-malformed.csv?raw'
import minimalCsv from './features/glucose/__fixtures__/libre-minimal.csv?raw'
import sampleCsv from './features/glucose/__fixtures__/libre-sample.csv?raw'

afterEach(() => {
  cleanup()
  window.history.pushState({}, '', '/')
})

describe('App routing and upload flow', () => {
  it('renders the analysis route by default', async () => {
    window.history.pushState({}, '', '/')
    render(<App />)

    expect(
      await screen.findByRole(
        'heading',
        { name: /CSV 업로드/i },
        { timeout: 4000 },
      ),
    ).toBeInTheDocument()
    await waitFor(() => {
      expect(document.title).toContain('Libre CSV 시간 기반 혈당 분석')
    })
  })

  it('renders showcase on /showcase', async () => {
    window.history.pushState({}, '', '/showcase')
    render(<App />)

    expect(
      await screen.findByRole('heading', { name: /Libre CSV warm-data design system/i }, { timeout: 4000 }),
    ).toBeInTheDocument()
    await waitFor(() => {
      expect(document.title).toContain('디자인 시스템 쇼케이스')
    })
  })

  it('uploads the real sample CSV and renders results after loading', async () => {
    window.history.pushState({}, '', '/')
    render(<App />)

    const input = (await screen.findAllByLabelText(/Libre CSV 파일 선택/i, {}, { timeout: 4000 }))[0]
    const file = new File([sampleCsv], 'libre-sample.csv', { type: 'text/csv' })

    await userEvent.upload(input, file)
    expect(await screen.findByText(/CSV를 분석하는 중입니다/i)).toBeInTheDocument()

    expect(
      await screen.findByRole('heading', { name: /시간 기반 혈당 추이/i }, { timeout: 8000 }),
    ).toBeInTheDocument()

    expect(screen.getByRole('heading', { name: /수치 기록/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /일자별 혈당 범위/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /날짜 × 시간대 히트맵/i })).toBeInTheDocument()
    expect(screen.getByText(/현재 \d+ 포인트/i)).toBeInTheDocument()
    expect(screen.getByText(/선택된 포인트가 없습니다/i)).toBeInTheDocument()

    const recordsHeading = screen.getByRole('heading', { name: /수치 기록/i })
    const rangeHeading = screen.getByRole('heading', { name: /일자별 혈당 범위/i })
    expect(
      recordsHeading.compareDocumentPosition(rangeHeading) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  })

  it('updates visible point count when threshold and date range change, then resets', async () => {
    window.history.pushState({}, '', '/')
    render(<App />)

    const input = (await screen.findAllByLabelText(/Libre CSV 파일 선택/i, {}, { timeout: 4000 }))[0]
    await userEvent.upload(input, new File([minimalCsv], 'libre-minimal.csv', { type: 'text/csv' }))

    await screen.findByText(/현재 5 포인트/i)

    const threshold = screen.getByLabelText(/임계값/i)
    await userEvent.clear(threshold)
    await userEvent.type(threshold, '140')

    await waitFor(() => {
      expect(screen.getByText(/현재 1 포인트/i)).toBeInTheDocument()
    })
    expect(screen.getByTestId('glucose-plot')).toBeInTheDocument()

    const scanCheckbox = screen.getByRole('checkbox', { name: /직접 확인/i })
    await userEvent.click(scanCheckbox)

    await waitFor(() => {
      expect(screen.getByText(/현재 0 포인트/i)).toBeInTheDocument()
    })
    expect(screen.getByRole('heading', { name: /메모/i })).toBeInTheDocument()
    expect(screen.getByText(/가벼운 운동 · 손끝채혈 확인/)).toBeInTheDocument()

    await userEvent.click(screen.getAllByRole('button', { name: /필터 초기화/i })[1]!)
    await waitFor(() => {
      expect(screen.getByText(/현재 5 포인트/i)).toBeInTheDocument()
    })
  })

  it('surfaces all memo-derived events from the minimal fixture', async () => {
    window.history.pushState({}, '', '/')
    render(<App />)

    const input = (await screen.findAllByLabelText(/Libre CSV 파일 선택/i, {}, { timeout: 4000 }))[0]
    await userEvent.upload(input, new File([minimalCsv], 'libre-minimal.csv', { type: 'text/csv' }))

    await waitFor(() => {
      expect(screen.getByText(/가벼운 운동 · 손끝채혈 확인/)).toBeInTheDocument()
      expect(screen.getAllByText(/식사 메모/).length).toBeGreaterThan(0)
    })
  })

  it('shows recovery guidance for malformed CSV uploads', async () => {
    window.history.pushState({}, '', '/')
    render(<App />)

    const input = (await screen.findAllByLabelText(/Libre CSV 파일 선택/i, {}, { timeout: 4000 }))[0]
    await userEvent.upload(input, new File([malformedCsv], 'libre-malformed.csv', { type: 'text/csv' }))

    expect(await screen.findByText(/CSV를 읽지 못했습니다/i)).toBeInTheDocument()
    expect(screen.getByText(/다른 CSV를 다시 업로드해보세요/i)).toBeInTheDocument()
  })
})
