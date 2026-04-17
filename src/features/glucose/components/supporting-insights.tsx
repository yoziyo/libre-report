import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../../../components/ui/card";
import { deriveSupportingInsights } from "../lib/derive-supporting-insights";
import type { GlucosePoint } from "../types";

function clamp(value: number, min: number, max: number) {
	return Math.min(Math.max(value, min), max);
}

function getHeatColor(
	value: number | null,
	min: number | null,
	max: number | null,
) {
	if (value === null) return "rgba(191, 193, 183, 0.18)";
	if (value < 70) {
		const intensity = clamp((70 - value) / 35, 0, 1);
		return `rgba(46, 122, 244, ${0.42 + intensity * 0.42})`;
	}
	if (value > 180) return "#ef5b56";
	if (value > 140) {
		const intensity = clamp((value - 140) / 40, 0, 1);
		return `rgba(245, 165, 1, ${0.45 + intensity * 0.45})`;
	}
	const low = min ?? 70;
	const high = max ?? 140;
	const ratio = clamp((value - low) / Math.max(high - low, 1), 0, 1);
	return `rgba(59, 103, 224, ${0.35 + ratio * 0.55})`;
}

export function SupportingInsights({ points }: { points: GlucosePoint[] }) {
	const insights = useMemo(() => deriveSupportingInsights(points), [points]);

	if (insights.dailyRanges.length === 0) return null;

	return (
		<section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
			<DailyRangeCard ranges={insights.dailyRanges} />
			<HeatmapCard
				rows={insights.heatmapRows}
				min={insights.heatMin}
				max={insights.heatMax}
			/>
		</section>
	);
}

type TooltipState = {
	x: number;
	y: number;
	lines: string[];
	align?: "left" | "right";
} | null;

function InsightTooltip({ tooltip }: { tooltip: TooltipState }) {
	if (!tooltip) return null;

	return createPortal(
		<div
			className="pointer-events-none fixed z-[80] max-w-[240px] rounded-[var(--radius-sm)] border border-border bg-primary px-3 py-2 text-sm text-primary-foreground shadow-[var(--shadow-float)]"
			style={{
				left: `${tooltip.x}px`,
				top: `${tooltip.y}px`,
				transform:
					tooltip.align === "right"
						? "translate(calc(-100% - 12px), -12px)"
						: "translate(12px, -12px)",
			}}
		>
			{tooltip.lines.map((line) => (
				<div key={line}>{line}</div>
			))}
		</div>,
		document.body,
	);
}

function DailyRangeCard({
	ranges,
}: {
	ranges: ReturnType<typeof deriveSupportingInsights>["dailyRanges"];
}) {
	const [tooltip, setTooltip] = useState<TooltipState>(null);
	const width = 900;
	const height = 360;
	const paddingLeft = 52;
	const paddingRight = 24;
	const paddingTop = 28;
	const paddingBottom = 58;
	const minValue = Math.min(...ranges.map((item) => item.minMgdl));
	const maxValue = Math.max(...ranges.map((item) => item.maxMgdl));
	const valueSpan = Math.max(maxValue - minValue, 1);
	const availableWidth = width - paddingLeft - paddingRight;
	const step =
		ranges.length > 1
			? availableWidth / (ranges.length - 1)
			: availableWidth / 2;
	const positions = ranges.map((_, index) => paddingLeft + index * step);
	const yFor = (value: number) =>
		height -
		paddingBottom -
		((value - minValue) / valueSpan) * (height - paddingTop - paddingBottom);

	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-xl">일자별 혈당 범위</CardTitle>
				<CardDescription>
					각 날짜의 평균값과 최소-최대 범위를 보여줍니다.
				</CardDescription>
			</CardHeader>
			<CardContent>
				<div className="relative overflow-x-auto rounded-[var(--radius-md)] border border-border bg-background px-4 py-4">
					<InsightTooltip tooltip={tooltip} />
					<svg viewBox={`0 0 ${width} ${height}`} className="min-w-[760px]">
						{[0.25, 0.5, 0.75].map((ratio) => {
							const y =
								paddingTop + ratio * (height - paddingTop - paddingBottom);
							return (
								<line
									key={ratio}
									x1={paddingLeft}
									x2={width - paddingRight}
									y1={y}
									y2={y}
									stroke="var(--grid)"
									strokeDasharray="4 6"
								/>
							);
						})}
						{ranges.map((item, index) => {
							const x = positions[index];
							const previousX = positions[index - 1];
							const nextX = positions[index + 1];
							const hitStart = index === 0 ? paddingLeft : (previousX + x) / 2;
							const hitEnd =
								index === ranges.length - 1
									? width - paddingRight
									: (x + nextX) / 2;
							const avgY = yFor(item.averageMgdl);
							return (
								<g
									key={item.dateLabel}
									onMouseMove={(event) => {
										setTooltip({
											x: event.clientX,
											y: clamp(event.clientY, 18, window.innerHeight - 18),
											align:
												event.clientX > window.innerWidth - 280
													? "right"
													: "left",
											lines: [
												item.dateLabel,
												`평균 ${item.averageMgdl} mg/dL`,
												`최소 ${item.minMgdl} · 최대 ${item.maxMgdl}`,
											],
										});
									}}
									onMouseLeave={() => setTooltip(null)}
								>
									<rect
										x={hitStart}
										y={paddingTop}
										width={Math.max(hitEnd - hitStart, 20)}
										height={height - paddingTop - paddingBottom}
										fill="rgba(0, 0, 0, 0.001)"
										pointerEvents="all"
									/>
									<line
										x1={x}
										x2={x}
										y1={yFor(item.minMgdl)}
										y2={yFor(item.maxMgdl)}
										stroke="rgba(118, 134, 160, 0.85)"
										strokeWidth="4"
										strokeLinecap="round"
									/>
									<circle cx={x} cy={avgY} r="7" fill="#3568e6" />
									<text
										x={x}
										y={height - 18}
										textAnchor="end"
										transform={`rotate(38 ${x} ${height - 18})`}
										fill="var(--muted-foreground)"
										fontSize="14"
									>
										{item.dateLabel.slice(5)}
									</text>
								</g>
							);
						})}
					</svg>
				</div>
			</CardContent>
		</Card>
	);
}

function HeatmapCard({
	rows,
	min,
	max,
}: {
	rows: ReturnType<typeof deriveSupportingInsights>["heatmapRows"];
	min: number | null;
	max: number | null;
}) {
	const [tooltip, setTooltip] = useState<TooltipState>(null);
	const viewportHeight = 360;

	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-xl">날짜 × 시간대 히트맵</CardTitle>
				<CardDescription>
					차가운 색은 저혈당, 따뜻한 색은 고혈당에 가깝습니다.
				</CardDescription>
			</CardHeader>
			<CardContent>
				<div
					className="relative overflow-auto rounded-[var(--radius-md)] border border-border bg-background px-4 py-4"
					style={{ height: `${viewportHeight}px` }}
				>
					<InsightTooltip tooltip={tooltip} />
					<div className="grid min-w-[760px] grid-cols-[72px_repeat(24,minmax(18px,1fr))] gap-x-1.5 gap-y-2 text-[13px]">
						<div />
						{Array.from({ length: 24 }, (_, hour) => (
							<div
								key={hour}
								className="text-center font-semibold text-muted-foreground"
							>
								{hour}
							</div>
						))}
						{rows.map((row) => (
							<div key={row.dateLabel} className="contents">
								<div
									key={`${row.dateLabel}-label`}
									className="font-semibold text-muted-foreground"
								>
									{row.dateLabel.slice(5)}
								</div>
								{row.cells.map((cell) => (
									<div
										key={`${row.dateLabel}-${cell.hour}`}
										className="h-6 rounded-[6px]"
										style={{
											background: getHeatColor(cell.averageMgdl, min, max),
										}}
										onMouseMove={(event) => {
											setTooltip({
												x: event.clientX,
												y: clamp(event.clientY, 18, window.innerHeight - 18),
												align:
													event.clientX > window.innerWidth - 280
														? "right"
														: "left",
												lines:
													cell.averageMgdl !== null
														? [
																`${row.dateLabel} ${String(cell.hour).padStart(2, "0")}:00`,
																`평균 ${cell.averageMgdl} mg/dL`,
															]
														: [
																`${row.dateLabel} ${String(cell.hour).padStart(2, "0")}:00`,
																"기록 없음",
															],
											});
										}}
										onMouseLeave={() => setTooltip(null)}
									/>
								))}
							</div>
						))}
					</div>
				</div>
			</CardContent>
		</Card>
	);
}
