"use client";

import {useQuery} from "@tanstack/react-query";
import {fetchGithubContributions} from "@/lib/github-api";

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
		if (count === 0) return "bg-gray-800";
		if (count <= 3) return "bg-green-900";
		if (count <= 6) return "bg-green-700";
		if (count <= 9) return "bg-green-500";
		return "bg-green-400";
	};

	const getLevel = (count: number) => {
		if (count === 0) return 0;
		if (count <= 3) return 1;
		if (count <= 6) return 2;
		if (count <= 9) return 3;
		return 4;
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
			<div className="bg-gray-900/50 border border-gray-700 rounded-lg p-6">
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
			<div className="bg-gray-900/50 border border-yellow-600/50 rounded-lg p-6">
				<div className="flex items-center gap-2 mb-4">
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

	// Get month labels from the weeks data
	const getMonthLabels = () => {
		const labels: {month: string; index: number}[] = [];
		let lastMonth = -1;

		contributions.weeks.forEach((week, weekIndex) => {
			if (week.contributionDays.length > 0) {
				const date = new Date(week.contributionDays[0].date);
				const month = date.getMonth();
				if (month !== lastMonth) {
					labels.push({month: months[month], index: weekIndex});
					lastMonth = month;
				}
			}
		});

		return labels;
	};

	const monthLabels = getMonthLabels();

	return (
		<div className="bg-foreground/2 border border-foreground/5 rounded-lg p-6">
			<div className="overflow-x-auto">
				{/* Month labels */}
				<div className="flex mb-2 ml-8">
					{monthLabels.map(({month, index}) => (
						<div
							key={`${month}-${index}`}
							className="text-xs text-gray-500"
							style={{
								position: "relative",
								left: `${index * 12}px`,
								marginRight: "auto",
							}}
						>
							{month}
						</div>
					))}
				</div>

				{/* Contribution grid */}
				<div className="flex gap-1">
					{/* Day labels */}
					<div className="flex flex-col gap-1 justify-start mr-2">
						<div className="text-xs text-gray-500 h-[10px]"></div>
						<div className="text-xs text-gray-500 h-[10px] leading-[10px]">
							Mon
						</div>
						<div className="text-xs text-gray-500 h-[10px]"></div>
						<div className="text-xs text-gray-500 h-[10px] leading-[10px]">
							Wed
						</div>
						<div className="text-xs text-gray-500 h-[10px]"></div>
						<div className="text-xs text-gray-500 h-[10px] leading-[10px]">
							Fri
						</div>
						<div className="text-xs text-gray-500 h-[10px]"></div>
					</div>

					{/* Contribution squares */}
					<div className="flex gap-[3px]">
						{contributions.weeks.map((week, weekIndex) => (
							<div
								key={weekIndex}
								className="flex flex-col gap-[3px]"
							>
								{week.contributionDays.map((day, dayIndex) => (
									<div
										key={dayIndex}
										className={`w-[10px] h-[10px] rounded-sm ${getLevelColor(
											day.contributionCount
										)}`}
										title={`${day.contributionCount} contributions on ${day.date}`}
									/>
								))}
							</div>
						))}
					</div>
				</div>
			</div>

			{/* Legend */}
			<div className="flex items-center justify-between mt-4 text-xs">
				<span className="text-gray-400">
					{contributions.totalContributions.toLocaleString()}{" "}
					contributions in the last year
				</span>
				<div className="flex items-center gap-1">
					<span className="text-gray-500">Less</span>
					<div className="flex gap-1">
						{[0, 1, 2, 3, 4].map((level) => (
							<div
								key={level}
								className={`w-[10px] h-[10px] rounded-sm ${getLevelColor(
									level === 0 ? 0 : level * 3
								)}`}
							/>
						))}
					</div>
					<span className="text-gray-500">More</span>
				</div>
			</div>
		</div>
	);
}
