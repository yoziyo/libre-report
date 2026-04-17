import { memo, useCallback, useEffect, useMemo, useRef } from "react";
import type { ComponentType, CSSProperties } from "react";
import echartsReactCoreModule from "echarts-for-react/lib/core";
import * as echarts from "echarts/core";
import type {
	ComposeOption,
	EChartsCoreOption,
	EChartsType,
} from "echarts/core";
import { LineChart, ScatterChart } from "echarts/charts";
import {
	GridComponent,
	TooltipComponent,
	DataZoomComponent,
	ToolboxComponent,
	MarkLineComponent,
	type GridComponentOption,
	type TooltipComponentOption,
	type DataZoomComponentOption,
	type ToolboxComponentOption,
} from "echarts/components";
import { CanvasRenderer, SVGRenderer } from "echarts/renderers";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../../../components/ui/card";
import { getSourceLabel } from "../lib/display-labels";
import {
	findNearestTimestampGroup,
	groupPointsByTimestamp,
	pickPointFromFocusedGroupByY,
} from "../lib/focused-chart-selection";
import { findNearestChartPoint } from "../lib/find-nearest-chart-point";
import type { GlucosePoint } from "../types";

interface AxisPointerEventPayload {
	axesInfo?: Array<{
		axisDim?: string;
		axisIndex?: number;
		value?: number | string | [number | string, unknown];
	}>;
}

const ReactEChartsCore =
	typeof echartsReactCoreModule === "function"
		? echartsReactCoreModule
		: (echartsReactCoreModule as { default?: unknown }).default;

if (typeof ReactEChartsCore !== "function") {
	throw new TypeError("echarts-for-react 로더를 불러오지 못했습니다.");
}

const EChartsComponent = ReactEChartsCore as unknown as ComponentType<{
	echarts: typeof echarts;
	option: EChartsCoreOption;
	lazyUpdate?: boolean;
	style?: CSSProperties;
	opts?: { renderer?: "canvas" | "svg" };
	onChartReady?: (instance: EChartsType) => void;
	onEvents?: Record<string, (payload: unknown) => void>;
}>;

echarts.use([
	GridComponent,
	TooltipComponent,
	DataZoomComponent,
	ToolboxComponent,
	MarkLineComponent,
	LineChart,
	ScatterChart,
	CanvasRenderer,
	SVGRenderer,
]);

type EChartsOption = ComposeOption<
	| GridComponentOption
	| TooltipComponentOption
	| DataZoomComponentOption
	| ToolboxComponentOption
>;

const COLORS = {
	foreground: "#4d4f46",
	mutedForeground: "#65675e",
	border: "#bfc1b7",
	grid: "#dfe2d8",
	background: "#fdfdf8",
	muted: "#eeefe9",
	accent: "#F54E00",
	accentSoft: "#fff1ea",
	highlight: "#F7A501",
	chartHistorical: "#23251d",
	chartScan: "#7d806f",
	threshold: "#b17816",
} as const;

function formatDateTick(value: number) {
	return new Intl.DateTimeFormat("ko-KR", {
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit",
	}).format(new Date(value));
}

function readAxisValue(value: unknown) {
	if (Array.isArray(value)) {
		const [first] = value;
		return typeof first === "number" ? first : Number(first);
	}

	return typeof value === "number" ? value : Number(value);
}

function safeConvertToPixel(chart: EChartsType, point: GlucosePoint) {
	try {
		const pixel = chart.convertToPixel({ xAxisIndex: 0, yAxisIndex: 0 }, [
			point.timestampMs,
			point.mgdl,
		]) as [number, number];

		if (
			!Array.isArray(pixel) ||
			!Number.isFinite(pixel[0]) ||
			!Number.isFinite(pixel[1])
		) {
			return null;
		}

		return pixel;
	} catch {
		return null;
	}
}

export const GlucoseTrendChart = memo(function GlucoseTrendChart({
	points,
	rangePoints,
	threshold,
	selectedPoint,
	onActivePoint,
}: {
	points: GlucosePoint[];
	rangePoints: GlucosePoint[];
	threshold: number | null;
	selectedPoint: GlucosePoint | null;
	onActivePoint: (point: GlucosePoint | null) => void;
}) {
	const chartRef = useRef<EChartsType | null>(null);
	const focusedGroupRef = useRef<GlucosePoint[] | null>(null);
	const visiblePointIds = useMemo(
		() => new Set(points.map((point) => point.id)),
		[points],
	);
	const visiblePointGroups = useMemo(
		() => groupPointsByTimestamp(points),
		[points],
	);
	const visibleHistoricalPoints = useMemo(
		() =>
			rangePoints.filter(
				(point) =>
					point.source === "historical" && visiblePointIds.has(point.id),
			),
		[rangePoints, visiblePointIds],
	);
	const visibleScanPoints = useMemo(
		() =>
			rangePoints.filter(
				(point) => point.source === "scan" && visiblePointIds.has(point.id),
			),
		[rangePoints, visiblePointIds],
	);
	const selectedPointMeta = useMemo(() => {
		if (!selectedPoint || !visiblePointIds.has(selectedPoint.id)) return null;

		if (selectedPoint.source === "historical") {
			const dataIndex = rangePoints.findIndex(
				(point) => point.id === selectedPoint.id,
			);
			return dataIndex >= 0 ? { seriesIndex: 0, dataIndex } : null;
		}

		const dataIndex = visibleScanPoints.findIndex(
			(point) => point.id === selectedPoint.id,
		);
		return dataIndex >= 0 ? { seriesIndex: 1, dataIndex } : null;
	}, [rangePoints, selectedPoint, visiblePointIds, visibleScanPoints]);

	const option = useMemo<EChartsCoreOption>(() => {
		const historicalData = rangePoints.map((point) => {
			if (point.source !== "historical" || !visiblePointIds.has(point.id)) {
				return [point.timestampMs, null];
			}

			return {
				value: [point.timestampMs, point.mgdl],
				pointId: point.id,
				timestampLabel: point.timestampLabel,
				sourceLabel: getSourceLabel(point.source),
			};
		});

		const scanData = rangePoints
			.filter(
				(point) => point.source === "scan" && visiblePointIds.has(point.id),
			)
			.map((point) => ({
				value: [point.timestampMs, point.mgdl],
				pointId: point.id,
				timestampLabel: point.timestampLabel,
				sourceLabel: getSourceLabel(point.source),
			}));

		const selectedData =
			selectedPoint && visiblePointIds.has(selectedPoint.id)
				? [
						{
							value: [selectedPoint.timestampMs, selectedPoint.mgdl],
							pointId: selectedPoint.id,
							timestampLabel: selectedPoint.timestampLabel,
							sourceLabel: getSourceLabel(selectedPoint.source),
						},
					]
				: [];

		return {
			animation: false,
			backgroundColor: "transparent",
			grid: {
				left: 60,
				right: 18,
				top: 24,
				bottom: rangePoints.length > 24 ? 88 : 32,
			},
			tooltip: {
				trigger: "axis",
				transitionDuration: 0,
				axisPointer: {
					type: "line",
					snap: true,
					animation: false,
					lineStyle: {
						color: COLORS.border,
						width: 1,
						type: "dashed",
					},
				},
				backgroundColor: COLORS.background,
				borderColor: COLORS.border,
				borderWidth: 1,
				textStyle: {
					color: COLORS.foreground,
					fontSize: 12,
				},
				extraCssText:
					"border-radius: 10px; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.18);",
				formatter: (params: unknown) => {
					const list = (Array.isArray(params) ? params : [params]) as Array<{
						axisValue: number;
						data?: Record<string, unknown>;
						seriesName: string;
						value: [number, number];
					}>;
					const valid = list.filter(
						(item) => Array.isArray(item.value) && item.value[1] !== null,
					);
					const first = valid[0];
					if (!first) return "";

					const header = formatDateTick(first.axisValue);
					const lines = valid.map((item) => {
						const sourceLabel =
							(item.data?.sourceLabel as string | undefined) ?? item.seriesName;
						return `${sourceLabel}: ${item.value[1]} mg/dL`;
					});
					return [header, ...lines].join("<br/>");
				},
			},
			toolbox: {
				right: 14,
				top: 4,
				itemGap: 10,
				feature: {
					dataZoom: {
						yAxisIndex: "none",
						title: {
							zoom: "드래그 확대",
							back: "확대 해제",
						},
					},
					restore: {
						title: "원래 보기",
					},
				},
				iconStyle: {
					borderColor: COLORS.foreground,
				},
				emphasis: {
					iconStyle: {
						borderColor: COLORS.accent,
					},
				},
			},
			xAxis: {
				type: "time",
				axisLine: { lineStyle: { color: COLORS.border } },
				axisLabel: {
					color: COLORS.mutedForeground,
					formatter: (value: number) => formatDateTick(value),
				},
				splitLine: { show: false },
			},
			yAxis: [
				{
					type: "value",
					axisLine: { show: false },
					axisTick: { show: false },
					axisLabel: {
						color: COLORS.mutedForeground,
						formatter: "{value} mg/dL",
					},
					splitLine: {
						lineStyle: {
							color: COLORS.grid,
							type: "dashed",
						},
					},
					min: (value: { min: number }) =>
						Math.max(Math.floor(value.min - 15), 40),
					max: (value: { max: number }) => Math.ceil(value.max + 20),
				},
			],
			dataZoom: [
				{
					type: "inside",
					xAxisIndex: 0,
					filterMode: "none",
					moveOnMouseMove: true,
					moveOnMouseWheel: "shift",
					zoomOnMouseWheel: true,
					preventDefaultMouseMove: true,
					throttle: 40,
				},
				{
					type: "slider",
					xAxisIndex: 0,
					filterMode: "none",
					height: 24,
					bottom: 18,
					borderColor: COLORS.border,
					fillerColor: "rgba(212, 201, 184, 0.45)",
					backgroundColor: COLORS.muted,
					handleStyle: {
						color: COLORS.background,
						borderColor: COLORS.border,
					},
					textStyle: {
						color: COLORS.mutedForeground,
					},
				},
			],
			series: [
				{
					name: "자동 기록 혈당",
					type: "line",
					data: historicalData,
					showSymbol: false,
					symbol: "circle",
					symbolSize: 6,
					connectNulls: false,
					sampling: "lttb",
					progressive: 4000,
					progressiveThreshold: 6000,
					lineStyle: {
						color: COLORS.chartHistorical,
						width: 2.5,
					},
					emphasis: {
						disabled: true,
					},
					markLine:
						threshold !== null
							? {
									silent: true,
									symbol: "none",
									label: {
										show: true,
										formatter: `${threshold} mg/dL`,
										color: COLORS.threshold,
										backgroundColor: "rgba(255,247,223,0.9)",
										padding: [4, 6],
										borderRadius: 999,
									},
									lineStyle: {
										color: COLORS.threshold,
										type: "dashed",
										width: 2,
									},
									data: [{ yAxis: threshold }],
								}
							: undefined,
				},
				{
					name: "직접 확인 혈당",
					type: "line",
					data: scanData,
					showSymbol: true,
					symbol: "circle",
					symbolSize: 7,
					connectNulls: false,
					lineStyle: {
						color: COLORS.chartScan,
						width: 2,
						type: "dashed",
					},
					itemStyle: {
						color: COLORS.chartScan,
					},
					emphasis: {
						disabled: true,
					},
				},
				{
					name: "선택 포인트",
					type: "scatter",
					data: selectedData,
					symbol: "circle",
					symbolSize: 17,
					silent: true,
					z: 8,
					itemStyle: {
						color: "#3568e6",
						borderColor: "#fffdf8",
						borderWidth: 4,
						shadowBlur: 18,
						shadowColor: "rgba(53, 104, 230, 0.35)",
					},
					emphasis: {
						disabled: true,
					},
					tooltip: {
						show: false,
					},
				},
			],
		} satisfies EChartsOption;
	}, [rangePoints, selectedPoint, threshold, visiblePointIds]);

	const chartEvents = useMemo(
		() => ({
			updateAxisPointer: (payload: unknown) => {
				const event = payload as AxisPointerEventPayload;
				const xAxisInfo =
					event.axesInfo?.find((axisInfo) => axisInfo.axisDim === "x") ??
					event.axesInfo?.[0];

				if (!xAxisInfo) {
					focusedGroupRef.current = null;
					return;
				}

				const axisValue = readAxisValue(xAxisInfo.value);
				focusedGroupRef.current =
					findNearestTimestampGroup(visiblePointGroups, axisValue)?.points ??
					null;
			},
			globalout: () => {
				focusedGroupRef.current = null;
			},
		}),
		[visiblePointGroups],
	);

	const handlePlotClick = useCallback(
		(event: React.MouseEvent<HTMLDivElement>) => {
			const chart = chartRef.current;
			if (!chart) return;

			const chartRect = chart.getDom().getBoundingClientRect();
			const clickX = event.clientX - chartRect.left;
			const clickY = event.clientY - chartRect.top;

			if (!chart.containPixel({ gridIndex: 0 }, [clickX, clickY])) {
				return;
			}

			const focusedGroup = focusedGroupRef.current;
			if (focusedGroup && focusedGroup.length > 0) {
				const selectedFromFocus = pickPointFromFocusedGroupByY({
					points: focusedGroup,
					clickY,
					getPixelY: (point) => safeConvertToPixel(chart, point)?.[1] ?? null,
				});

				if (selectedFromFocus) {
					onActivePoint(
						points.find((point) => point.id === selectedFromFocus.id) ?? null,
					);
					return;
				}
			}

			const toSelectablePoints = (seriesPoints: GlucosePoint[]) =>
				seriesPoints
					.map((point) => {
						const pixel = safeConvertToPixel(chart, point);
						if (!pixel) {
							return null;
						}

						return {
							id: point.id,
							x: pixel[0],
							y: pixel[1],
							source: point.source,
						};
					})
					.filter(
						(point): point is NonNullable<typeof point> => point !== null,
					);

			const selected = findNearestChartPoint({
				clickX,
				clickY,
				series: [
					toSelectablePoints(visibleHistoricalPoints),
					toSelectablePoints(visibleScanPoints),
				],
			});

			if (!selected) return;
			onActivePoint(points.find((point) => point.id === selected.id) ?? null);
		},
		[onActivePoint, points, visibleHistoricalPoints, visibleScanPoints],
	);

	const renderer = useMemo<"canvas" | "svg">(() => {
		if (
			typeof window !== "undefined" &&
			/jsdom/i.test(window.navigator.userAgent)
		) {
			return "svg";
		}
		return "canvas";
	}, []);

	const syncSelectedFocus = useCallback(() => {
		const chart = chartRef.current;
		if (!chart) return;

		if (!selectedPoint || !selectedPointMeta) {
			chart.dispatchAction({ type: "hideTip" });
			return;
		}

		const pixel = safeConvertToPixel(chart, selectedPoint);
		if (!pixel) {
			return;
		}

		chart.dispatchAction({
			type: "updateAxisPointer",
			x: pixel[0],
			y: pixel[1],
		});
		chart.dispatchAction({
			type: "showTip",
			seriesIndex: selectedPointMeta.seriesIndex,
			dataIndex: selectedPointMeta.dataIndex,
		});
	}, [selectedPoint, selectedPointMeta]);

	useEffect(() => {
		syncSelectedFocus();
	}, [syncSelectedFocus]);

	useEffect(() => {
		return () => {
			chartRef.current = null;
		};
	}, []);

	return (
		<Card className="h-full">
			<CardHeader>
				<CardTitle className="text-xl">시간 기반 혈당 추이</CardTitle>
				<CardDescription>
					확대 축소로 범위를 조정하고, 선택으로 해당 값을 선택할 수 있습니다.
				</CardDescription>
			</CardHeader>
			<CardContent>
				<div
					className="h-[420px] w-full"
					data-testid="glucose-plot"
					onClick={handlePlotClick}
					onMouseLeave={() => {
						focusedGroupRef.current = null;
					}}
				>
					<EChartsComponent
						echarts={echarts}
						option={option}
						lazyUpdate
						style={{ width: "100%", height: "100%" }}
						opts={{ renderer }}
						onEvents={chartEvents}
						onChartReady={(instance) => {
							chartRef.current = instance;
							syncSelectedFocus();
						}}
					/>
				</div>
			</CardContent>
		</Card>
	);
});
