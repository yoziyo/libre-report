import {
  Activity,
  ArrowRight,
  BadgeInfo,
  ChartLine,
  DatabaseZap,
  Focus,
  Layers2,
  Palette,
  Pill,
  Ruler,
  Search,
  SlidersHorizontal,
  Sparkles,
  SquareDashedMousePointer,
  SwatchBook,
  TableProperties,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { Seo } from '../components/seo'
import { Badge } from '../components/ui/badge'
import { Button } from '../components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../components/ui/card'
import { Input } from '../components/ui/input'
import { Switch } from '../components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
import { Textarea } from '../components/ui/textarea'
import { Tooltip, TooltipContent, TooltipTrigger } from '../components/ui/tooltip'

const foundationCards = [
  {
    title: 'Warm analytics, not sterile BI',
    description:
      'Warm parchment canvas + sage borders keep the interface data-dense without feeling clinical or corporate.',
    icon: Palette,
  },
  {
    title: 'Orange only appears with intent',
    description:
      'The accent should reward interaction: hover, selection, emphasis, event markers, and high-signal annotations.',
    icon: Sparkles,
  },
  {
    title: 'Reading comfort over glossy polish',
    description:
      'IBM Plex Sans, generous line-height, tight radius, and layered surfaces create a serious but humane analysis tool.',
    icon: Focus,
  },
]

const colorTokens = [
  {
    name: 'Warm Parchment',
    token: '--background',
    value: '#fdfdf8',
    usage: 'Page canvas, long-form reading background',
  },
  {
    name: 'Olive Ink',
    token: '--foreground',
    value: '#4d4f46',
    usage: 'Primary UI text, body copy',
  },
  {
    name: 'Deep Olive',
    token: '--headline',
    value: '#23251d',
    usage: 'Headlines, chart axes, strong emphasis',
  },
  {
    name: 'Sage Cream',
    token: '--muted',
    value: '#eeefe9',
    usage: 'Inputs, muted panels, table headers',
  },
  {
    name: 'Light Sage',
    token: '--secondary',
    value: '#e5e7e0',
    usage: 'Secondary buttons, toolbar surfaces',
  },
  {
    name: 'Sage Border',
    token: '--border',
    value: '#bfc1b7',
    usage: 'Primary containment, dividers, field borders',
  },
  {
    name: 'Input Border',
    token: '--input-border',
    value: '#b6b7af',
    usage: 'Form fields, dense toolbars',
  },
  {
    name: 'Near Black',
    token: '--primary',
    value: '#1e1f23',
    usage: 'Primary CTA, strong navigation actions',
  },
  {
    name: 'PostHog Orange',
    token: '--accent',
    value: '#F54E00',
    usage: 'Hover text, event markers, active emphasis',
  },
  {
    name: 'Amber Highlight',
    token: '--highlight',
    value: '#F7A501',
    usage: 'Thresholds, featured status, chart alert line',
  },
  {
    name: 'Warm Tan',
    token: '--tan',
    value: '#d4c9b8',
    usage: 'Featured neutral CTA, editorial highlight block',
  },
  {
    name: 'Focus Blue',
    token: '--ring',
    value: 'rgba(59,130,246,.5)',
    usage: 'Keyboard-only focus indication',
  },
]

const typeScale = [
  {
    label: 'Display',
    meta: '56 / 800 / 1.05 / -0.04em',
    preview: 'Glucose stories, not sterile charts.',
    className:
      'text-[clamp(2.8rem,6vw,4.5rem)] font-extrabold tracking-[-0.04em] leading-[1.05] text-headline',
  },
  {
    label: 'Section heading',
    meta: '36 / 700 / 1.2 / -0.02em',
    preview: 'Filters should feel editorial, not bureaucratic.',
    className: 'text-4xl font-bold tracking-[-0.02em] leading-[1.2] text-headline',
  },
  {
    label: 'Feature heading',
    meta: '24 / 700 / 1.35 / -0.01em',
    preview: 'High-signal components',
    className: 'text-2xl font-bold tracking-[-0.01em] leading-[1.35] text-headline',
  },
  {
    label: 'Body emphasis',
    meta: '18 / 600 / 1.55 / 0',
    preview:
      'Use weight and spacing to direct attention before relying on color.',
    className: 'text-lg font-semibold leading-[1.55] text-foreground',
  },
  {
    label: 'Body',
    meta: '16 / 400 / 1.65 / 0',
    preview:
      'The default reading style should stay comfortable across long report pages, detail drawers, and dense notes.',
    className: 'text-base font-normal leading-[1.65] text-foreground',
  },
  {
    label: 'UI label',
    meta: '13 / 700 / 1.2 / 0.03em',
    preview: 'FIELD LABEL / STATUS / SEGMENT',
    className: 'text-[13px] font-bold uppercase tracking-[0.03em] text-muted-foreground',
  },
  {
    label: 'Monospace',
    meta: '13 / 500 / 1.55 / 0',
    preview: '2026-04-17 13:26 · historical=104 mg/dL',
    className: 'font-mono text-[13px] font-medium leading-[1.55] text-headline',
  },
]

const spacingScale = [
  ['space-1', '2px', 'hairline nesting'],
  ['space-2', '4px', 'tight icon rhythm'],
  ['space-3', '6px', 'PostHog-style compact controls'],
  ['space-4', '8px', 'default inline gap'],
  ['space-5', '12px', 'input padding / badge stacks'],
  ['space-6', '16px', 'default card padding'],
  ['space-7', '24px', 'section interior spacing'],
  ['space-8', '32px', 'major cluster separation'],
  ['space-9', '40px', 'hero split rhythm'],
  ['space-10', '48px', 'page section top-bottom'],
  ['space-11', '64px', 'editorial breaks'],
]

const radiusScale = [
  ['radius-2xs', '2px', 'micro tags / rule chips'],
  ['radius-xs', '4px', 'inputs / tabs / quiet buttons'],
  ['radius-sm', '6px', 'primary buttons / cards'],
  ['radius-md', '10px', 'feature panels / showcase tiles'],
  ['radius-lg', '16px', 'hero blocks / editorial containers'],
  ['radius-pill', '9999px', 'status pills / segmented badges'],
]

const componentSpecs = [
  {
    name: 'Button',
    detail: 'default · secondary · outline · warm · ghost · quiet',
  },
  {
    name: 'Input / Textarea',
    detail: 'sage surface, dense border, blue ring, olive copy',
  },
  {
    name: 'Badge',
    detail: 'neutral / orange / highlight / outline / solid',
  },
  {
    name: 'Tabs',
    detail: 'dense segmented toolbar with active paper surface',
  },
  {
    name: 'Switch',
    detail: 'micro-control for filter modes and derived states',
  },
  {
    name: 'Surface cards',
    detail: 'default / muted / featured / floating',
  },
  {
    name: 'Table shell',
    detail: 'header tint, row hover, monospace values, low-radius rows',
  },
]

const sampleRows = [
  ['2026-03-31 12:08', 'Historical', '84', 'In range', '15m cadence'],
  ['2026-03-31 12:21', 'Scan', '93', 'In range', 'Manual scan'],
  ['2026-03-31 12:50', 'Event', '—', 'Meal note', '식사 메모, 손끝채혈 확인'],
  ['2026-03-31 13:08', 'Historical', '81', 'In range', 'Quiet drift'],
  ['2026-03-31 17:59', 'Event', '—', 'Exercise', '운동 메모'],
]

const trendPoints = [
  { label: '06:00', value: 88, kind: 'historical' },
  { label: '08:00', value: 96, kind: 'historical' },
  { label: '09:30', value: 102, kind: 'scan' },
  { label: '11:00', value: 98, kind: 'historical' },
  { label: '12:30', value: 111, kind: 'scan' },
  { label: '13:15', value: 124, kind: 'historical' },
  { label: '15:00', value: 118, kind: 'historical' },
  { label: '17:30', value: 132, kind: 'scan' },
  { label: '19:00', value: 120, kind: 'historical' },
  { label: '21:00', value: 108, kind: 'historical' },
]

const events = [
  { label: 'Meal note', time: '12:50', position: 0.47 },
  { label: 'Exercise', time: '17:59', position: 0.79 },
]

function ShowcasePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Seo
        title="Libre CSV 디자인 시스템 쇼케이스"
        description="Libre CSV 분석 화면에 사용되는 토큰, 컴포넌트, 레이아웃 원칙을 모아둔 디자인 시스템 쇼케이스입니다."
        noindex
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Libre CSV 디자인 시스템 쇼케이스',
          description:
            'Libre CSV 분석 화면에 사용되는 토큰, 컴포넌트, 레이아웃 원칙을 모아둔 쇼케이스 페이지',
        }}
      />
      <div className="mx-auto flex w-full max-w-[1480px] flex-col gap-8 px-4 py-6 md:px-6 md:py-8 xl:px-8">
        <section className="rounded-[var(--radius-lg)] border border-border bg-card px-5 py-6 shadow-[var(--shadow-subtle)] md:px-8 md:py-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(320px,0.95fr)]">
            <div className="space-y-5">
              <Badge variant="orange" className="w-fit">
                DESIGN.md → Design System → Showcase
              </Badge>
              <h1 className="max-w-4xl text-[clamp(2.5rem,5.8vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-headline">
                Libre CSV warm-data design system
              </h1>
              <p className="max-w-3xl text-lg leading-[1.7] text-foreground/90">
                PostHog-inspired warmth, tightened for glucose analytics. This
                system keeps the sage editorial mood from <code>DESIGN.md</code>{' '}
                while specifying tokens, components, and layout rules for a
                dense single-page analysis experience.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button>
                  Build from tokens
                  <ArrowRight className="size-4" />
                </Button>
                <Button variant="secondary">Warm sage controls</Button>
                <Button variant="warm">Featured neutral CTA</Button>
                <Button variant="ghost">Orange hover flash</Button>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <MetricTile
                  label="Color posture"
                  value="Olive + parchment"
                  description="Warm, earthy, non-clinical"
                />
                <MetricTile
                  label="Component posture"
                  value="Tight radius"
                  description="4–6px core controls"
                />
                <MetricTile
                  label="Interaction posture"
                  value="Hover reveals orange"
                  description="Intent > decoration"
                />
              </div>
            </div>

            <Card className="overflow-hidden">
              <CardHeader className="gap-4 border-b border-border/80 bg-muted/60">
                <Badge variant="outline" className="w-fit">
                  Showcase brief
                </Badge>
                <div className="space-y-2">
                  <CardTitle className="text-2xl">
                    Component-ready source of truth
                  </CardTitle>
                  <CardDescription className="text-base leading-[1.65]">
                    Buttons, fields, spacing, radius, surfaces, and chart shells
                    are defined here first so the later glucose viewer can ship
                    against a stable visual contract.
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="grid gap-3 pt-6">
                {foundationCards.map(({ icon: Icon, title, description }) => (
                  <div
                    key={title}
                    className="rounded-[var(--radius-sm)] border border-border bg-background px-4 py-3"
                  >
                    <div className="mb-2 flex items-center gap-2 text-headline">
                      <Icon className="size-4" />
                      <h2 className="text-sm font-semibold">{title}</h2>
                    </div>
                    <p className="text-sm leading-[1.65] text-muted-foreground">
                      {description}
                    </p>
                  </div>
                ))}
              </CardContent>
              <CardFooter className="border-t border-border/80 bg-muted/50">
                <p className="text-sm leading-[1.65] text-muted-foreground">
                  Implementation baseline: Tailwind v4 + shadcn-style primitives
                  + Radix behaviors + IBM Plex typography.
                </p>
              </CardFooter>
            </Card>
          </div>
        </section>

        <Tabs defaultValue="foundations" className="space-y-6">
          <div className="flex flex-col gap-4 rounded-[var(--radius-md)] border border-border bg-card p-3 shadow-[var(--shadow-subtle)] md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-[var(--radius-sm)] border border-border bg-muted p-2 text-headline">
                <SwatchBook className="size-5" />
              </div>
              <div>
                <p className="text-[13px] font-bold uppercase tracking-[0.03em] text-muted-foreground">
                  Showcase sections
                </p>
                <p className="text-sm leading-[1.6] text-foreground">
                  Foundations first, then components, then report-ready patterns.
                </p>
              </div>
            </div>
            <TabsList className="w-full md:w-auto">
              <TabsTrigger value="foundations">Foundations</TabsTrigger>
              <TabsTrigger value="components">Components</TabsTrigger>
              <TabsTrigger value="patterns">Patterns</TabsTrigger>
              <TabsTrigger value="contracts">Contracts</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="foundations" className="space-y-6">
            <SectionIntro
              icon={Palette}
              eyebrow="Foundations"
              title="Tokens should preserve the warm anti-corporate personality."
              description="Every token here is tuned from DESIGN.md, but adjusted for a serious health-data context: less marketing whimsy, more analytical clarity."
            />

            <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
              {colorTokens.map((token) => (
                <Card key={token.token} className="overflow-hidden">
                  <div
                    className="h-24 border-b border-border"
                    style={{ backgroundColor: token.value }}
                  />
                  <CardContent className="space-y-2 pt-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-base font-semibold text-headline">
                          {token.name}
                        </h3>
                        <p className="font-mono text-xs text-muted-foreground">
                          {token.token}
                        </p>
                      </div>
                      <Badge variant="outline">{token.value}</Badge>
                    </div>
                    <p className="text-sm leading-[1.65] text-muted-foreground">
                      {token.usage}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(340px,0.9fr)]">
              <Card>
                <CardHeader>
                  <CardTitle>Typography ramp</CardTitle>
                  <CardDescription>
                    IBM Plex Sans drives the interface; IBM Plex Mono is reserved
                    for timestamps, values, and technical metadata.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  {typeScale.map((typeItem) => (
                    <div
                      key={typeItem.label}
                      className="rounded-[var(--radius-sm)] border border-border bg-background px-4 py-4"
                    >
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <p className="text-[13px] font-bold uppercase tracking-[0.03em] text-muted-foreground">
                          {typeItem.label}
                        </p>
                        <Badge variant="outline">{typeItem.meta}</Badge>
                      </div>
                      <p className={typeItem.className}>{typeItem.preview}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Ruler className="size-4" />
                      Spacing scale
                    </CardTitle>
                    <CardDescription>
                      Eight is still the backbone, but 2px and 6px are promoted
                      to match the compact PostHog rhythm.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {spacingScale.map(([token, value, usage]) => (
                      <ScaleRow key={token} name={token} value={value} note={usage} />
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Pill className="size-4" />
                      Radius scale
                    </CardTitle>
                    <CardDescription>
                      Keep corners function-first. Most core controls stay within
                      4–6px.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {radiusScale.map(([token, value, usage]) => (
                      <div
                        key={token}
                        className="flex items-center gap-4 rounded-[var(--radius-sm)] border border-border bg-background p-3"
                      >
                        <div
                          className="size-14 shrink-0 border border-border bg-muted"
                          style={{ borderRadius: value }}
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-mono text-xs text-headline">
                              {token}
                            </p>
                            <Badge variant="outline">{value}</Badge>
                          </div>
                          <p className="text-sm leading-[1.55] text-muted-foreground">
                            {usage}
                          </p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="components" className="space-y-6">
            <SectionIntro
              icon={SquareDashedMousePointer}
              eyebrow="Components"
              title="Core components stay dense, tactile, and low-radius."
              description="Hover flashes orange, focus uses blue ring, borders stay sage, and every interaction avoids layout shift."
            />

            <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(360px,0.9fr)]">
              <Card>
                <CardHeader>
                  <CardTitle>Button system</CardTitle>
                  <CardDescription>
                    Use near-black for decisive actions, sage for utility,
                    outline/ghost for secondary exploration, and warm tan only
                    for featured neutral emphasis.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex flex-wrap gap-3">
                    <Button>Primary action</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="warm">Warm featured</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="quiet">Quiet field</Button>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button size="sm">Small dense</Button>
                    <Button>Default</Button>
                    <Button size="lg">Large CTA</Button>
                    <Button size="icon" aria-label="Filter panel">
                      <SlidersHorizontal className="size-4" />
                    </Button>
                  </div>
                  <div className="grid gap-3 md:grid-cols-3">
                    <SpecCallout
                      title="Hover"
                      description="Text shifts to accent orange or amber; no scaling that causes reflow."
                    />
                    <SpecCallout
                      title="Focus"
                      description="4px blue ring reserved for keyboard focus only."
                    />
                    <SpecCallout
                      title="Density"
                      description="Compact padding reflects report-toolbar usage, not generic marketing buttons."
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Badge inventory</CardTitle>
                  <CardDescription>
                    Badges separate system state from semantic chart events.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-3">
                  <Badge>Default</Badge>
                  <Badge variant="solid">Solid olive</Badge>
                  <Badge variant="orange">Orange event</Badge>
                  <Badge variant="highlight">Threshold</Badge>
                  <Badge variant="outline">Outline</Badge>
                </CardContent>
                <CardFooter>
                  <p className="text-sm leading-[1.65] text-muted-foreground">
                    Use badges for density, not decoration. Avoid oversized
                    pills except for high-level filters or grouped states.
                  </p>
                </CardFooter>
              </Card>
            </div>

            <div className="grid gap-6 xl:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
              <Card>
                <CardHeader>
                  <CardTitle>Form fields</CardTitle>
                  <CardDescription>
                    Inputs should feel like part of the report surface: sage
                    fill, visible border, dark value text, muted placeholders.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2">
                  <FieldDemo
                    label="Search notes"
                    helper="Compact utility field with left icon affordance."
                  >
                    <div className="relative">
                      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input className="pl-10" placeholder="메모, 날짜, 데이터구분 검색" />
                    </div>
                  </FieldDemo>

                  <FieldDemo
                    label="Threshold"
                    helper="Numeric filters stay tight and toolbar-friendly."
                  >
                    <Input type="number" defaultValue="140" />
                  </FieldDemo>

                  <FieldDemo
                    label="Date from"
                    helper="Native datetime inputs are acceptable for dense analysis."
                  >
                    <Input type="datetime-local" defaultValue="2026-03-31T06:00" />
                  </FieldDemo>

                  <FieldDemo
                    label="Date to"
                    helper="Paired temporal controls should align vertically."
                  >
                    <Input type="datetime-local" defaultValue="2026-03-31T23:59" />
                  </FieldDemo>

                  <FieldDemo
                    label="Analyst note"
                    helper="Textarea uses same fill and border rhythm as inputs."
                    className="md:col-span-2"
                  >
                    <Textarea
                      rows={5}
                      defaultValue={
                        '운동 / 식사 / 손끝채혈 같은 메모는 차트 이벤트와 연결하되, 의료적 판단 문구는 만들지 않는다.'
                      }
                    />
                  </FieldDemo>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Micro interactions</CardTitle>
                  <CardDescription>
                    Small state controls should read as system utilities, not
                    playful toggles.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between rounded-[var(--radius-sm)] border border-border bg-background px-4 py-3">
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-headline">
                        Show exact timestamps
                      </p>
                      <p className="text-sm leading-[1.55] text-muted-foreground">
                        Default on for data-trust workflows.
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between rounded-[var(--radius-sm)] border border-border bg-background px-4 py-3">
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-headline">
                        Merge scan + historical
                      </p>
                      <p className="text-sm leading-[1.55] text-muted-foreground">
                        Use visual distinction, not hidden data removal.
                      </p>
                    </div>
                    <Switch />
                  </div>
                  <div className="rounded-[var(--radius-sm)] border border-dashed border-border bg-muted/55 px-4 py-3">
                    <div className="mb-2 flex items-center gap-2">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            className="inline-flex cursor-help items-center gap-2 text-sm font-semibold text-headline"
                          >
                            <BadgeInfo className="size-4" />
                            Tooltip contract
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>
                          Use tooltips for terse clarification only. Never hide
                          core data in them.
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <p className="text-sm leading-[1.65] text-muted-foreground">
                      Hover/focus surfaces may reveal detail, but point-in-time
                      glucose values must remain available in plain text too.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="patterns" className="space-y-6">
            <SectionIntro
              icon={Layers2}
              eyebrow="Patterns"
              title="Showcase how the foundations translate into report-ready layouts."
              description="These are not final product screens; they are compositional patterns the later glucose page should reuse."
            />

            <div className="grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
              <Card className="overflow-hidden">
                <CardHeader className="border-b border-border bg-muted/55">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <ChartLine className="size-4" />
                        Chart shell pattern
                      </CardTitle>
                      <CardDescription>
                        Warm background, sage grid, dark historical line, muted
                        scan markers, orange event markers, amber threshold.
                      </CardDescription>
                    </div>
                    <Badge variant="highlight">Threshold line @ 140</Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <TrendPreview />
                </CardContent>
              </Card>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Toolbar composition</CardTitle>
                    <CardDescription>
                      Dense filter bars are first-class citizens for this
                      product.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid gap-3">
                      <div className="grid gap-3 md:grid-cols-2">
                        <Input type="datetime-local" defaultValue="2026-03-31T06:00" />
                        <Input type="datetime-local" defaultValue="2026-03-31T23:59" />
                      </div>
                      <div className="grid gap-3 md:grid-cols-[1fr_180px_auto]">
                        <Input placeholder="Search note or event" />
                        <Input type="number" defaultValue="140" />
                        <Button variant="secondary">Apply filters</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>KPI row</CardTitle>
                    <CardDescription>
                      KPI cards use editorial language with strong numeric
                      hierarchy.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-3 sm:grid-cols-2">
                    <MetricTile
                      label="Avg glucose"
                      value="104"
                      description="mg/dL, filtered range"
                    />
                    <MetricTile
                      label="High events"
                      value="6"
                      description="≥ 140 mg/dL points"
                    />
                    <MetricTile
                      label="Event notes"
                      value="135"
                      description="memo-linked rows"
                    />
                    <MetricTile
                      label="Coverage"
                      value="5,349"
                      description="records in CSV"
                    />
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DatabaseZap className="size-4" />
                    Table shell pattern
                  </CardTitle>
                  <CardDescription>
                    Sticky-ish header treatment, monospace timestamps, and row
                    hover without drastic background jumps.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-hidden rounded-[var(--radius-sm)] border border-border">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead className="bg-muted text-muted-foreground">
                        <tr>
                          {['Timestamp', 'Type', 'Value', 'Status', 'Note'].map(
                            (column) => (
                              <th
                                key={column}
                                className="border-b border-border px-4 py-3 font-semibold"
                              >
                                {column}
                              </th>
                            ),
                          )}
                        </tr>
                      </thead>
                      <tbody className="bg-background">
                        {sampleRows.map((row) => (
                          <tr
                            key={`${row[0]}-${row[1]}`}
                            className="transition-colors duration-200 hover:bg-muted/50"
                          >
                            <td className="border-b border-border px-4 py-3 font-mono text-[13px] text-headline">
                              {row[0]}
                            </td>
                            <td className="border-b border-border px-4 py-3">
                              {row[1]}
                            </td>
                            <td className="border-b border-border px-4 py-3 font-semibold text-headline">
                              {row[2]}
                            </td>
                            <td className="border-b border-border px-4 py-3">
                              <Badge
                                variant={
                                  row[3] === 'Meal note'
                                    ? 'orange'
                                    : row[3] === 'In range'
                                      ? 'outline'
                                      : 'highlight'
                                }
                              >
                                {row[3]}
                              </Badge>
                            </td>
                            <td className="border-b border-border px-4 py-3 text-muted-foreground">
                              {row[4]}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="size-4" />
                    Loading / empty posture
                  </CardTitle>
                  <CardDescription>
                    Even system states stay warm and editorial — never clinical
                    gray boxes.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="rounded-[var(--radius-sm)] border border-border bg-background p-4">
                    <div className="mb-3 flex items-center gap-2">
                      <div className="size-2 rounded-full bg-accent" />
                      <p className="text-sm font-semibold text-headline">
                        Analyzing CSV
                      </p>
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 animate-pulse rounded-full bg-muted" />
                      <div className="h-3 w-[82%] animate-pulse rounded-full bg-muted" />
                      <div className="h-3 w-[64%] animate-pulse rounded-full bg-muted" />
                    </div>
                  </div>
                  <div className="rounded-[var(--radius-sm)] border border-dashed border-border bg-muted/45 p-5">
                    <p className="mb-2 text-sm font-semibold text-headline">
                      Empty state rule
                    </p>
                    <p className="text-sm leading-[1.65] text-muted-foreground">
                      Tell the user what filter combination caused the empty
                      result, offer one direct recovery action, and keep the
                      message plain: “No points matched ≥ 180 mg/dL in this time
                      range.”
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="contracts" className="space-y-6">
            <SectionIntro
              icon={TableProperties}
              eyebrow="Contracts"
              title="Document the rules future pages should inherit."
              description="This is the operational handoff layer: token names, component inventory, and the future mapping between the design system and the analysis screen."
            />

            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <Card>
                <CardHeader>
                  <CardTitle>Token contract</CardTitle>
                  <CardDescription>
                    CSS variables are the source of truth; Tailwind utilities map
                    onto them.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <pre className="overflow-x-auto rounded-[var(--radius-sm)] border border-border bg-[#f8f7f1] p-4 font-mono text-[12px] leading-[1.7] text-headline">
                    <code>{`:root {
  --background: #fdfdf8;
  --foreground: #4d4f46;
  --headline: #23251d;
  --muted: #eeefe9;
  --secondary: #e5e7e0;
  --border: #bfc1b7;
  --primary: #1e1f23;
  --accent: #F54E00;
  --highlight: #F7A501;
  --radius-xs: 4px;
  --radius-sm: 6px;
  --radius-md: 10px;
  --space-4: 8px;
  --space-6: 16px;
  --space-8: 32px;
}`}</code>
                  </pre>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Component inventory</CardTitle>
                  <CardDescription>
                    The showcase page intentionally covers the components most
                    likely to be reused in the glucose analysis product.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {componentSpecs.map((spec) => (
                    <div
                      key={spec.name}
                      className="flex items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-border bg-background px-4 py-3"
                    >
                      <p className="text-sm font-semibold text-headline">
                        {spec.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {spec.detail}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <Card>
                <CardHeader>
                  <CardTitle>Usage rules</CardTitle>
                  <CardDescription>
                    The warm editorial identity should never reduce data trust.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm leading-[1.7] text-muted-foreground">
                  <RuleRow
                    label="Do"
                    text="Keep core data visible in text, not only inside hover interactions."
                  />
                  <RuleRow
                    label="Do"
                    text="Use orange for intent and event emphasis, not as a constant background wash."
                  />
                  <RuleRow
                    label="Do"
                    text="Prefer borders and surface changes over heavy shadow stacks."
                  />
                  <RuleRow
                    label="Do not"
                    text="Introduce blue/purple SaaS gradients; they fight the DESIGN.md mood."
                  />
                  <RuleRow
                    label="Do not"
                    text="Round every card to 16–24px. This system stays tight and functional."
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Future analysis-page mapping</CardTitle>
                  <CardDescription>
                    These design-system blocks directly map to the next product
                    phase.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3 md:grid-cols-2">
                  <MappingTile
                    title="Toolbar"
                    description="From/to datetime, threshold field, event search, toggle chips"
                  />
                  <MappingTile
                    title="KPI row"
                    description="avg / max / filtered count / event count / in-range ratio"
                  />
                  <MappingTile
                    title="Trend chart"
                    description="historical vs scan series, threshold line, event markers"
                  />
                  <MappingTile
                    title="Data table"
                    description="timestamp, type, value, note, memo-derived tags"
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}

function SectionIntro({
  icon: Icon,
  eyebrow,
  title,
  description,
}: {
  icon: typeof Palette
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <div className="flex flex-col gap-3 rounded-[var(--radius-md)] border border-border bg-card px-5 py-5 shadow-[var(--shadow-subtle)] md:px-6">
      <div className="flex items-center gap-3">
        <div className="rounded-[var(--radius-sm)] border border-border bg-muted p-2 text-headline">
          <Icon className="size-4" />
        </div>
        <p className="text-[13px] font-bold uppercase tracking-[0.03em] text-muted-foreground">
          {eyebrow}
        </p>
      </div>
      <div className="space-y-2">
        <h2 className="text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-headline">
          {title}
        </h2>
        <p className="max-w-3xl text-base leading-[1.7] text-foreground/90">
          {description}
        </p>
      </div>
    </div>
  )
}

function MetricTile({
  label,
  value,
  description,
}: {
  label: string
  value: string
  description: string
}) {
  return (
    <div className="rounded-[var(--radius-sm)] border border-border bg-background px-4 py-4">
      <p className="mb-2 text-[13px] font-bold uppercase tracking-[0.03em] text-muted-foreground">
        {label}
      </p>
      <p className="text-3xl font-bold tracking-[-0.03em] text-headline">
        {value}
      </p>
      <p className="mt-2 text-sm leading-[1.6] text-muted-foreground">
        {description}
      </p>
    </div>
  )
}

function ScaleRow({
  name,
  value,
  note,
}: {
  name: string
  value: string
  note: string
}) {
  return (
    <div className="grid grid-cols-[96px_72px_minmax(0,1fr)] items-center gap-3 rounded-[var(--radius-sm)] border border-border bg-background px-3 py-3">
      <p className="font-mono text-xs text-headline">{name}</p>
      <Badge variant="outline">{value}</Badge>
      <p className="text-sm leading-[1.55] text-muted-foreground">{note}</p>
    </div>
  )
}

function FieldDemo({
  label,
  helper,
  className,
  children,
}: {
  label: string
  helper: string
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={[
        'space-y-2 rounded-[var(--radius-sm)] border border-border bg-background p-4',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="space-y-1">
        <label className="text-[13px] font-bold uppercase tracking-[0.03em] text-muted-foreground">
          {label}
        </label>
        <p className="text-sm leading-[1.55] text-muted-foreground">{helper}</p>
      </div>
      {children}
    </div>
  )
}

function SpecCallout({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="rounded-[var(--radius-sm)] border border-border bg-background px-4 py-3">
      <p className="mb-1 text-sm font-semibold text-headline">{title}</p>
      <p className="text-sm leading-[1.6] text-muted-foreground">{description}</p>
    </div>
  )
}

function RuleRow({
  label,
  text,
}: {
  label: string
  text: string
}) {
  return (
    <div className="rounded-[var(--radius-sm)] border border-border bg-background px-4 py-3">
      <p className="mb-1 text-sm font-semibold text-headline">{label}</p>
      <p>{text}</p>
    </div>
  )
}

function MappingTile({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="rounded-[var(--radius-sm)] border border-border bg-background px-4 py-4">
      <p className="mb-2 text-sm font-semibold text-headline">{title}</p>
      <p className="text-sm leading-[1.65] text-muted-foreground">
        {description}
      </p>
    </div>
  )
}

function TrendPreview() {
  const width = 860
  const height = 320
  const minX = 56
  const maxX = width - 36
  const minY = 28
  const maxY = height - 40
  const values = trendPoints.map((point) => point.value)
  const minValue = Math.min(...values, 70)
  const maxValue = Math.max(...values, 160)
  const normalizeX = (index: number) =>
    minX + (index / Math.max(trendPoints.length - 1, 1)) * (maxX - minX)
  const normalizeY = (value: number) =>
    maxY - ((value - minValue) / (maxValue - minValue)) * (maxY - minY)

  const historicalPath = trendPoints
    .filter((point) => point.kind === 'historical')
    .map((point, _, filtered) => {
      const originalIndex = trendPoints.indexOf(point)
      const prefix = filtered[0] === point ? 'M' : 'L'
      return `${prefix} ${normalizeX(originalIndex)} ${normalizeY(point.value)}`
    })
    .join(' ')

  const gridValues = [70, 100, 140, 180]

  return (
    <div className="grid gap-0 lg:grid-cols-[minmax(0,1.25fr)_320px]">
      <div className="overflow-hidden border-b border-border lg:border-b-0 lg:border-r">
        <div className="overflow-x-auto bg-background px-3 py-4 md:px-5">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="min-w-[720px]"
            role="img"
            aria-label="Sample glucose trend chart shell"
          >
            {gridValues.map((gridValue) => {
              const y = normalizeY(gridValue)
              return (
                <g key={gridValue}>
                  <line
                    x1={minX}
                    x2={maxX}
                    y1={y}
                    y2={y}
                    stroke={gridValue === 140 ? 'var(--chart-threshold)' : 'var(--grid)'}
                    strokeDasharray={gridValue === 140 ? '4 4' : '2 6'}
                    strokeWidth={gridValue === 140 ? 2 : 1}
                  />
                  <text
                    x={18}
                    y={y + 4}
                    fill="var(--muted-foreground)"
                    fontSize="12"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {gridValue}
                  </text>
                </g>
              )
            })}

            {events.map((event) => {
              const x = minX + event.position * (maxX - minX)
              return (
                <g key={event.time}>
                  <line
                    x1={x}
                    x2={x}
                    y1={minY}
                    y2={maxY}
                    stroke="var(--accent)"
                    strokeDasharray="3 5"
                    strokeWidth="1.5"
                  />
                  <text
                    x={x + 8}
                    y={minY + 14}
                    fill="var(--accent)"
                    fontSize="12"
                    fontFamily="IBM Plex Sans, sans-serif"
                  >
                    {event.label}
                  </text>
                </g>
              )
            })}

            <path
              d={historicalPath}
              fill="none"
              stroke="var(--chart-historical)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
            />

            {trendPoints.map((point, index) => {
              const x = normalizeX(index)
              const y = normalizeY(point.value)
              return (
                <g key={`${point.label}-${point.value}`}>
                  <circle
                    cx={x}
                    cy={y}
                    r={point.kind === 'scan' ? 5.5 : 4}
                    fill={
                      point.kind === 'scan'
                        ? 'var(--chart-scan)'
                        : 'var(--chart-historical)'
                    }
                    stroke="var(--background)"
                    strokeWidth="2"
                  />
                </g>
              )
            })}

            {trendPoints.map((point, index) => (
              <text
                key={`axis-${point.label}`}
                x={normalizeX(index)}
                y={height - 12}
                textAnchor="middle"
                fill="var(--muted-foreground)"
                fontSize="12"
                fontFamily="IBM Plex Mono, monospace"
              >
                {point.label}
              </text>
            ))}
          </svg>
        </div>
      </div>

      <div className="bg-muted/45 p-5">
        <div className="space-y-5">
          <div className="rounded-[var(--radius-sm)] border border-border bg-background p-4">
            <p className="mb-1 text-[13px] font-bold uppercase tracking-[0.03em] text-muted-foreground">
              Tooltip contract
            </p>
            <p className="text-base font-semibold text-headline">
              12:30 · 111 mg/dL
            </p>
            <p className="mt-2 text-sm leading-[1.65] text-muted-foreground">
              Exact timestamp and value must appear in text. Hover is additive,
              never the only place the user can read the number.
            </p>
          </div>

          <div className="grid gap-3">
            <LegendRow label="Historical glucose" color="var(--chart-historical)" />
            <LegendRow label="Scan glucose" color="var(--chart-scan)" />
            <LegendRow label="Event marker" color="var(--chart-event)" />
            <LegendRow label="Threshold line" color="var(--chart-threshold)" />
          </div>

          <div className="rounded-[var(--radius-sm)] border border-border bg-background p-4">
            <p className="mb-2 text-sm font-semibold text-headline">
              Pattern notes
            </p>
            <ul className="space-y-2 text-sm leading-[1.65] text-muted-foreground">
              <li>• Warm chart panel, no dark-mode dashboard chrome by default</li>
              <li>• Threshold line should read as annotation, not alarm siren</li>
              <li>• Event markers can be orange because they represent intent</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function LegendRow({ label, color }: { label: string; color: string }) {
  return (
    <div className="flex items-center gap-3 rounded-[var(--radius-sm)] border border-border bg-background px-4 py-3">
      <span
        className="inline-block size-3 rounded-full"
        style={{ backgroundColor: color }}
      />
      <span className="text-sm text-headline">{label}</span>
    </div>
  )
}

export default ShowcasePage
