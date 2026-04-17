import {
	createColumnHelper,
	flexRender,
	getCoreRowModel,
	useReactTable,
} from "@tanstack/react-table";
import { useDeferredValue, useEffect, useMemo, useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { Badge } from "../../../components/ui/badge";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../../../components/ui/card";
import { cn } from "../../../lib/utils";
import { getSourceLabel } from "../lib/display-labels";
import type { GlucosePoint } from "../types";

const columnHelper = createColumnHelper<GlucosePoint>();

export function GlucoseRecordsTable({
	points,
	selectedPointId,
	onSelectPoint,
}: {
	points: GlucosePoint[];
	selectedPointId: string | null;
	onSelectPoint: (point: GlucosePoint) => void;
}) {
	const tableContainerRef = useRef<HTMLDivElement>(null);
	const deferredPoints = useDeferredValue(points);

	const columns = useMemo(
		() => [
			columnHelper.accessor("timestampLabel", {
				id: "timestamp",
				header: "시각",
				cell: (info) => (
					<span className="font-mono text-[13px] text-headline">
						{info.getValue()}
					</span>
				),
			}),
			columnHelper.accessor("source", {
				header: "유형",
				cell: (info) => (
					<Badge
						variant={info.getValue() === "historical" ? "solid" : "outline"}
					>
						{getSourceLabel(info.getValue())}
					</Badge>
				),
			}),
			columnHelper.accessor("mgdl", {
				header: "mg/dL",
				cell: (info) => (
					<span className="font-semibold text-headline">{info.getValue()}</span>
				),
			}),
			columnHelper.accessor("dateLabel", {
				header: "날짜",
			}),
			columnHelper.accessor("note", {
				header: "연결 메모",
				cell: (info) =>
					info.getValue() || <span className="text-muted-foreground">—</span>,
			}),
		],
		[],
	);

	// eslint-disable-next-line react-hooks/incompatible-library
	const table = useReactTable({
		data: deferredPoints,
		columns,
		getCoreRowModel: getCoreRowModel(),
	});

	const rows = table.getRowModel().rows;
	const columnCount = table.getVisibleLeafColumns().length;

	const rowVirtualizer = useVirtualizer({
		count: rows.length,
		getItemKey: (index) => rows[index]?.id ?? index,
		getScrollElement: () => tableContainerRef.current,
		estimateSize: () => 57,
		overscan: 14,
		initialRect: {
			width: 0,
			height: 640,
		},
	});

	const virtualRows = rowVirtualizer.getVirtualItems();
	const paddingTop = virtualRows.length > 0 ? virtualRows[0]!.start : 0;
	const paddingBottom =
		virtualRows.length > 0
			? rowVirtualizer.getTotalSize() - virtualRows[virtualRows.length - 1]!.end
			: 0;
	const selectedIndex = rows.findIndex(
		(row) => row.original.id === selectedPointId,
	);

	useEffect(() => {
		if (selectedIndex < 0) return;
		rowVirtualizer.scrollToIndex(selectedIndex, { align: "center" });
	}, [rowVirtualizer, selectedIndex]);

	return (
		<Card className="xl:flex xl:h-[860px] xl:flex-col">
			<CardHeader>
				<CardTitle className="text-xl">수치 기록</CardTitle>
				<CardDescription>
					정확한 시각과 mg/dL을 확인하고 선택합니다.
				</CardDescription>
			</CardHeader>
			<CardContent className="xl:flex xl:min-h-0 xl:flex-1 xl:flex-col">
        <div
          ref={tableContainerRef}
          className="max-h-[780px] overflow-auto rounded-[var(--radius-sm)] border border-border xl:h-full xl:max-h-none"
        >
					<table className="w-full border-collapse text-left text-sm">
						<thead className="sticky top-0 z-10 bg-muted text-muted-foreground">
							{table.getHeaderGroups().map((headerGroup) => (
								<tr key={headerGroup.id}>
									{headerGroup.headers.map((header) => (
										<th
											key={header.id}
											className="border-b border-border px-4 py-3 font-semibold"
										>
											{header.isPlaceholder
												? null
												: flexRender(
														header.column.columnDef.header,
														header.getContext(),
													)}
										</th>
									))}
								</tr>
							))}
						</thead>
						<tbody className="bg-background">
							{paddingTop > 0 ? (
								<tr>
									<td
										colSpan={columnCount}
										style={{ height: `${paddingTop}px` }}
									/>
								</tr>
							) : null}

							{virtualRows.map((virtualRow) => {
								const row = rows[virtualRow.index];
								if (!row) return null;

								return (
									<tr
										key={row.id}
										data-index={virtualRow.index}
										data-point-id={row.original.id}
										ref={(node) => {
											if (node) rowVirtualizer.measureElement(node);
										}}
										tabIndex={0}
										aria-selected={row.original.id === selectedPointId}
										onClick={() => onSelectPoint(row.original)}
										onKeyDown={(event) => {
											if (event.key === "Enter" || event.key === " ") {
												event.preventDefault();
												onSelectPoint(row.original);
											}
										}}
										className={cn(
											"cursor-pointer transition-[background-color,box-shadow,transform] duration-200 hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35",
											row.original.id === selectedPointId &&
												"bg-accent-soft/55 shadow-[inset_4px_0_0_0_var(--color-accent)] hover:bg-accent-soft/55",
										)}
									>
										{row.getVisibleCells().map((cell) => (
											<td
												key={cell.id}
												className={cn(
													"border-b border-border px-4 py-3 align-top text-foreground/90",
													row.original.id === selectedPointId &&
														"text-foreground",
												)}
											>
												{flexRender(
													cell.column.columnDef.cell,
													cell.getContext(),
												)}
											</td>
										))}
									</tr>
								);
							})}

							{paddingBottom > 0 ? (
								<tr>
									<td
										colSpan={columnCount}
										style={{ height: `${paddingBottom}px` }}
									/>
								</tr>
							) : null}
						</tbody>
					</table>
				</div>
			</CardContent>
		</Card>
	);
}
