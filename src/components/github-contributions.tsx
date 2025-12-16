"use client";

import {useQuery} from "@tanstack/react-query";
import {fetchGithubContributions} from "@/lib/github-api";
import {ScrollArea, ScrollBar} from "./ui/scroll-area";

interface ContributionDay {
	contributionCount: number;
	date: string;
	weekday: number;
}

interface ContributionWeek {
	contributionDays: ContributionDay[];
}

interface ContributionsData {
	totalContributions: number;
	weeks: ContributionWeek[];
}

const GITHUB_USERNAME = "samieazubike";

// Cell size in pixels
const CELL_SIZE = 10;
const CELL_GAP = 3;

export function GitHubContributions() {
	const {
		data: contributions,
		isLoading,
		error,
	} = useQuery<ContributionsData>({
		queryKey: ["github-contributions", GITHUB_USERNAME],
		queryFn: () => fetchGithubContributions(GITHUB_USERNAME),
		staleTime: 1000 * 60 * 60, // 1 hour
		retry: 2,
	});

	const getLevelColor = (count: number) => {
		if (count === 0) return "bg-[#161b22]";
		if (count <= 3) return "bg-[#0e4429]";
		if (count <= 6) return "bg-[#006d32]";
		if (count <= 9) return "bg-[#26a641]";
		return "bg-[#39d353]";
	};

	const months = [
		"Jan",
		"Feb",
		"Mar",
		"Apr",
		"May",
		"Jun",
		"Jul",
		"Aug",
		"Sep",
		"Oct",
		"Nov",
		"Dec",
	];

	if (isLoading) {
		return (
			<div className="bg-[#0d1117] border border-[#30363d] rounded-lg p-4">
				<div className="flex items-center justify-center gap-2">
					<div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-400 border-t-transparent" />
					<span className="text-sm text-gray-400">
						Loading GitHub contributions...
					</span>
				</div>
			</div>
		);
	}

	if (error || !contributions) {
		return (
			<div className="bg-[#0d1117] border border-yellow-600/50 rounded-lg p-4">
				<div className="flex items-center gap-2">
					<svg
						className="w-4 h-4 text-yellow-500"
						fill="currentColor"
						viewBox="0 0 20 20"
					>
						<path
							fillRule="evenodd"
							d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
							clipRule="evenodd"
						/>
					</svg>
					<span className="text-sm text-yellow-500">
						{error instanceof Error
							? error.message
							: "Failed to load contributions"}
					</span>
				</div>
			</div>
		);
	}

	// Normalize weeks to always have 7 days (pad with empty days if needed)
	const normalizedWeeks = contributions.weeks.map((week, weekIndex) => {
		const days: (ContributionDay | null)[] = Array(7).fill(null);

		week.contributionDays.forEach((day) => {
			days[day.weekday] = day;
		});

		return days;
	});

	// Get month labels positioned correctly
	const getMonthLabels = () => {
		const labels: {month: string; weekIndex: number}[] = [];
		let lastMonth = -1;

		contributions.weeks.forEach((week, weekIndex) => {
			// Find the first valid day in the week to determine month
			const firstDay = week.contributionDays.find((d) => d.date);
			if (firstDay) {
				const date = new Date(firstDay.date);
				const month = date.getMonth();
				if (month !== lastMonth) {
					labels.push({month: months[month], weekIndex});
					lastMonth = month;
				}
			}
		});

		return labels;
	};

	const monthLabels = getMonthLabels();
	const totalWeeks = contributions.weeks.length;
	const gridWidth = totalWeeks * (CELL_SIZE + CELL_GAP);

	return (
		<div className="bg-foreground/3 border border-foreground/8 rounded-lg p-4 overflow-x-auto">
			<ScrollArea className={`min-w-[${gridWidth + 40}px]`}>
				{/* Month labels */}
				<div
					className="flex mb-1 text-xs text-[#7d8590]"
					style={{marginLeft: 32}}
				>
					{monthLabels.map(({month, weekIndex}, i) => {
						const nextWeekIndex =
							monthLabels[i + 1]?.weekIndex ?? totalWeeks;
						const width =
							(nextWeekIndex - weekIndex) *
							(CELL_SIZE + CELL_GAP);
						return (
							<div
								key={`${month}-${weekIndex}`}
								style={{width}}
								className="shrink-0"
							>
								{month}
							</div>
						);
					})}
				</div>

				{/* Contribution grid */}
				<div className="flex">
					{/* Day labels */}
					<div
						className="flex flex-col text-xs text-[#7d8590] mr-1"
						style={{gap: CELL_GAP}}
					>
						<div
							style={{
								height: CELL_SIZE,
								lineHeight: `${CELL_SIZE}px`,
							}}
						></div>
						<div
							style={{
								height: CELL_SIZE,
								lineHeight: `${CELL_SIZE}px`,
							}}
						>
							Mon
						</div>
						<div
							style={{
								height: CELL_SIZE,
								lineHeight: `${CELL_SIZE}px`,
							}}
						></div>
						<div
							style={{
								height: CELL_SIZE,
								lineHeight: `${CELL_SIZE}px`,
							}}
						>
							Wed
						</div>
						<div
							style={{
								height: CELL_SIZE,
								lineHeight: `${CELL_SIZE}px`,
							}}
						></div>
						<div
							style={{
								height: CELL_SIZE,
								lineHeight: `${CELL_SIZE}px`,
							}}
						>
							Fri
						</div>
						<div
							style={{
								height: CELL_SIZE,
								lineHeight: `${CELL_SIZE}px`,
							}}
						></div>
					</div>

					{/* Contribution squares */}
					<div className="flex" style={{gap: CELL_GAP}}>
						{normalizedWeeks.map((week, weekIndex) => (
							<div
								key={weekIndex}
								className="flex flex-col"
								style={{gap: CELL_GAP}}
							>
								{week.map((day, dayIndex) => (
									<div
										key={dayIndex}
										className={`rounded-[2px] ${
											day
												? getLevelColor(
														day.contributionCount
												  )
												: "bg-[#161b22]"
										}`}
										style={{
											width: CELL_SIZE,
											height: CELL_SIZE,
										}}
										title={
											day
												? `${day.contributionCount} contributions on ${day.date}`
												: "No contributions"
										}
									/>
								))}
							</div>
						))}
					</div>
				</div>

				{/* Legend and link */}
				<div className="flex items-center justify-between mt-2 text-xs text-[#7d8590]">
					<span>
						{contributions.totalContributions} contributions in the
						last year
					</span>
					<div className="flex items-center gap-1">
						<span>Less</span>
						<div className="flex" style={{gap: 2}}>
							{[0, 1, 4, 7, 10].map((count, i) => (
								<div
									key={i}
									className={`rounded-[2px] ${getLevelColor(
										count
									)}`}
									style={{
										width: CELL_SIZE,
										height: CELL_SIZE,
									}}
								/>
							))}
						</div>
						<span>More</span>
					</div>
                </div>
                <ScrollBar orientation="horizontal" />
			</ScrollArea>
		</div>
	);
}
