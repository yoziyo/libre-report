import { Badge } from "../../../components/ui/badge";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../../../components/ui/card";
import { deriveMealInsights } from "../lib/derive-meal-insights";
import type { NoteEvent } from "../types";

function formatDelta(value: number | null) {
	if (value === null) return "—";
	const prefix = value > 0 ? "+" : "";
	return `${prefix}${value} mg/dL`;
}

function formatPeak(value: number | null) {
	return value !== null ? `${value} mg/dL` : "—";
}

export function MealInsightPanel({ events }: { events: NoteEvent[] }) {
	const insights = deriveMealInsights(events);

	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-xl">식사 메모 요약</CardTitle>
				<CardDescription>
					식사 메모를 규칙 기반으로 묶고, 이후 30/60/120분 구간에서 확인된 최고
					혈당 변화를 정리합니다.
				</CardDescription>
			</CardHeader>
			<CardContent className="space-y-6">
				{insights.topItems.length > 0 ? (
					<section className="space-y-3">
						<div className="space-y-1">
							<h3 className="text-sm font-bold tracking-[-0.01em] text-headline">
								상승 폭이 큰 항목
							</h3>
							<p className="text-sm leading-[1.65] text-muted-foreground">
								메모에서 음식 이름이 반복해서 등장한 경우만 항목별로 묶습니다.
							</p>
						</div>
						<div className="grid gap-3 lg:grid-cols-2 xl:grid-cols-3">
							{insights.topItems.map((item) => (
								<div
									key={item.itemLabel}
									className="rounded-[var(--radius-sm)] border border-border bg-background px-4 py-4"
								>
									<div className="mb-3 flex items-center justify-between gap-3">
										<p className="font-semibold text-headline">
											{item.itemLabel}
										</p>
									</div>
									<dl className="space-y-2 text-sm">
										<div className="flex items-center justify-between gap-3">
											<dt className="text-muted-foreground">평균 최고 상승</dt>
											<dd className="font-semibold text-headline">
												{formatDelta(item.averagePeakDeltaMgdl)}
											</dd>
										</div>
										<div className="flex items-center justify-between gap-3">
											<dt className="text-muted-foreground">평균 최고 혈당</dt>
											<dd className="font-semibold text-headline">
												{formatPeak(item.averagePeakMgdl)}
											</dd>
										</div>
										<div className="flex items-center justify-between gap-3">
											<dt className="text-muted-foreground">최고 혈당</dt>
											<dd className="font-semibold text-headline">
												{formatPeak(item.maxPeakMgdl)}
											</dd>
										</div>
									</dl>
									<p className="mt-3 text-xs text-muted-foreground">
										최근 기록 {item.lastSeenAt}
									</p>
								</div>
							))}
						</div>
					</section>
				) : (
					<div className="rounded-[var(--radius-sm)] border border-border bg-background px-4 py-4 text-sm leading-[1.7] text-muted-foreground">
						현재 CSV에서는 음식 이름이 들어간 식사 메모가 충분하지 않아 항목별
						묶음을 만들지 못했습니다.
					</div>
				)}

				{insights.recentResponses.length > 0 ? (
					<section className="space-y-3">
						<div className="space-y-1">
							<h3 className="text-sm font-bold tracking-[-0.01em] text-headline">
								최근 식사 반응
							</h3>
							<p className="text-sm leading-[1.65] text-muted-foreground">
								개별 식사 메모 뒤에 확인된 최고 혈당값과 상승 폭을 최근 순서대로
								보여줍니다.
							</p>
						</div>
						<div className="space-y-3">
							{insights.recentResponses.map((response) => (
								<div
									key={response.eventId}
									className="rounded-[var(--radius-sm)] border border-border bg-background px-4 py-4"
								>
									<div className="mb-2 flex flex-wrap items-center gap-2">
										<Badge variant="highlight">{response.timestampLabel}</Badge>
										<span className="text-sm font-semibold text-headline">
											{response.notePreview}
										</span>
									</div>
									<div className="grid gap-2 text-sm text-foreground/90 md:grid-cols-3">
										<p>기준 혈당 {formatPeak(response.baselineMgdl)}</p>
										<p>최고 혈당 {formatPeak(response.peakMgdl)}</p>
										<p>최고 상승 {formatDelta(response.peakDeltaMgdl)}</p>
									</div>
								</div>
							))}
						</div>
					</section>
				) : null}
			</CardContent>
		</Card>
	);
}
