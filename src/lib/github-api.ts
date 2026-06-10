export async function fetchGithubContributions(username: string) {
	const GITHUB_TOKEN = process.env.NEXT_PUBLIC_GITHUB_TOKEN;
	// v2: cache now includes totalCommits
	const CACHE_KEY = `github-contributions-v2-${username}`;
	const CACHE_TTL = 3600; // 1 hour in seconds

	if (!GITHUB_TOKEN) {
		console.error("No GitHub token found!");
		throw new Error("GitHub token is required");
	}

	const cachedData = getCachedData(CACHE_KEY);
	if (cachedData) {
		return cachedData.value;
	}

	try {
		const query = `
			query($username: String!) {
				user(login: $username) {
					contributionsCollection {
						totalCommitContributions
						restrictedContributionsCount
						contributionCalendar {
							totalContributions
							weeks {
								contributionDays {
									contributionCount
									date
									weekday
								}
							}
						}
					}
				}
			}
		`;

		const response = await fetch("https://api.github.com/graphql", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${GITHUB_TOKEN}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				query,
				variables: {
					username,
				},
			}),
		});

		const data = await response.json();
		if (data.errors) {
			throw new Error(data.errors[0].message);
        }
        console.log(data)

		const contributionsCollection =
			data.data?.user?.contributionsCollection;
		const contributionsData = {
			totalContributions:
				contributionsCollection?.contributionCalendar
					?.totalContributions || 0,
			totalCommits:
				(contributionsCollection?.totalCommitContributions || 0) +
				(contributionsCollection?.restrictedContributionsCount || 0),
			weeks:
				contributionsCollection?.contributionCalendar?.weeks || [],
		};

		setCachedData(CACHE_KEY, contributionsData, CACHE_TTL);
		return contributionsData;
	} catch (error) {
		console.error("Error fetching GitHub contributions:", error);
		throw error;
	}
}

function setCachedData(
	key: string,
	value: ContributionsData,
	ttl: number
): void {
	const item = {
		value,
		timestamp: Date.now(),
		ttl: ttl * 1000,
	};
	localStorage.setItem(key, JSON.stringify(item));
}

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
	totalCommits: number;
	weeks: ContributionWeek[];
}

interface CachedItem {
	value: ContributionsData;
	timestamp: number;
	ttl: number;
}

function getCachedData(key: string): CachedItem | null {
	try {
		if (typeof window === "undefined") return null;
		const item = localStorage.getItem(key);
		if (!item) return null;

		const parsedItem: CachedItem = JSON.parse(item);
		const now = Date.now();

		if (now - parsedItem.timestamp > parsedItem.ttl) {
			localStorage.removeItem(key);
			return null;
		}

		return parsedItem;
	} catch {
		return null;
	}
}

export function invalidateContributionsCache(username: string): void {
	if (typeof window === "undefined") return;
	localStorage.removeItem(`github-contributions-v2-${username}`);
}
