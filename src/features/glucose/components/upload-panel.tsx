import { FileUp, Sparkles } from "lucide-react";
import type { ChangeEvent } from "react";
import { Button } from "../../../components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../../../components/ui/card";
import { cn } from "../../../lib/utils";

export function UploadPanel({
	onFileSelect,
	isLoading,
	fileName,
	fullscreen = false,
}: {
	onFileSelect: (file: File) => Promise<void>;
	isLoading: boolean;
	fileName?: string;
	fullscreen?: boolean;
}) {
	async function handleChange(event: ChangeEvent<HTMLInputElement>) {
		const file = event.target.files?.[0];
		if (!file) return;
		await onFileSelect(file);
		event.target.value = "";
	}

	return (
		<Card className={cn("h-full bg-card", fullscreen && "overflow-hidden")}>
			<CardHeader>
				<CardTitle
					className={cn("text-2xl", fullscreen && "text-3xl md:text-4xl")}
				>
					CSV 업로드
				</CardTitle>
				<CardDescription>
					libre view에서 받은 데이터를 업로드 해주세요.
				</CardDescription>
			</CardHeader>
			<CardContent className={cn("space-y-4", fullscreen && "space-y-6")}>
				<div className={cn(fullscreen && "relative")}>
					{fullscreen ? (
						<>
							<div className="pointer-events-none absolute inset-0 -z-10 rounded-[var(--radius-lg)] bg-accent-soft/60 blur-3xl" />
							<div className="pointer-events-none absolute -left-8 -top-8 size-28 rounded-full bg-accent-soft/80 opacity-80 animate-pulse" />
							<div className="pointer-events-none absolute -bottom-6 -right-6 size-24 rounded-full bg-highlight-soft opacity-80 animate-pulse [animation-delay:400ms]" />
						</>
					) : null}
					<label
						className={cn(
							"flex cursor-pointer flex-col gap-4 rounded-[var(--radius-md)] border border-dashed border-border bg-muted/55 p-5 transition-colors duration-200 hover:border-accent/50 hover:bg-background",
							fullscreen &&
								"min-h-[360px] items-center justify-center gap-5 rounded-[var(--radius-lg)] border-2 bg-background/80 px-8 py-10 text-center",
						)}
					>
						<div
							className={cn(
								"flex items-center gap-3 text-headline",
								fullscreen && "flex-col gap-4",
							)}
						>
							<div
								className={cn(
									"rounded-[var(--radius-sm)] border border-border bg-background p-2",
									fullscreen &&
										"rounded-full border-border/80 bg-accent-soft/70 p-5 shadow-none",
								)}
							>
								<FileUp className={cn("size-4", fullscreen && "size-8")} />
							</div>
							<div className={cn(fullscreen && "space-y-2")}>
								<p
									className={cn(
										"text-sm font-semibold",
										fullscreen && "text-xl",
									)}
								>
									{fileName ? "파일 선택됨" : "Libre CSV 파일 선택"}
								</p>
								<p
									className={cn(
										"text-sm text-muted-foreground",
										fullscreen && "max-w-md text-base leading-[1.7]",
									)}
								>
									{fileName ? `${fileName}` : ""}
								</p>
							</div>
						</div>
						<input
							type="file"
							accept=".csv,text/csv"
							className="sr-only"
							disabled={isLoading}
							onChange={handleChange}
						/>
						<div className="flex flex-wrap gap-3">
							<Button asChild size={fullscreen ? "lg" : "default"}>
								<span>{isLoading ? "분석 중..." : "CSV 첨부하기"}</span>
							</Button>
						</div>
					</label>
				</div>

				{!fullscreen ? (
					<div className="grid gap-3 sm:grid-cols-2">
						<SmallTrustCard
							icon={Sparkles}
							title="정확한 수치 우선"
							description="정확한 시각과 mg/dL 표시가 기본입니다."
						/>
						<SmallTrustCard
							icon={FileUp}
							title="바로 분석 시작"
							description="업로드 후 로딩 화면을 거쳐 분석 화면으로 전환됩니다."
						/>
					</div>
				) : null}
			</CardContent>
		</Card>
	);
}

function SmallTrustCard({
	icon: Icon,
	title,
	description,
}: {
	icon: typeof Sparkles;
	title: string;
	description: string;
}) {
	return (
		<div className="rounded-[var(--radius-sm)] border border-border bg-background px-4 py-3">
			<div className="mb-2 flex items-center gap-2 text-headline">
				<Icon className="size-4" />
				<p className="text-sm font-semibold">{title}</p>
			</div>
			<p className="text-sm leading-[1.65] text-muted-foreground">
				{description}
			</p>
		</div>
	);
}
