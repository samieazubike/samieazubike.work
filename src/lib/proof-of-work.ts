export interface Project {
	title: string;
	description: string;
	tags: string[];
	github?: string;
	live?: string;
	year: string;
	highlight?: string;
}

export interface LeadershipRole {
	role: string;
	organization: string;
	period: string;
	description: string;
}

export interface WorkExperience {
	role: string;
	company: string;
	period: string;
	description: string;
	stack: string[];
}

// TODO: Refine descriptions / add or remove projects as you ship them.
export const projects: Project[] = [
	{
		title: "Nayra",
		description:
			"Forms that collect money — a fintech SaaS where anyone builds payment-enabled forms without a gateway account. Non-custodial: Paystack subaccounts per form with instant settlement straight to the user's bank.",
		tags: ["Next.js", "TypeScript", "Laravel", "Fintech"],
		live: "https://nayra.com.ng",
		year: "2026",
		highlight: "Founder",
	},
	{
		title: "Stellar Wave Hub",
		description:
			"A discovery platform for the Stellar Wave Program — explore, rate, and track blockchain research projects and decentralized applications built on Stellar.",
		tags: ["Next.js", "TypeScript", "Stellar", "Web3"],
		github: "https://github.com/samieazubike/stellar-wave-hub",
		live: "https://usestellarwavehub.vercel.app",
		year: "2026",
		highlight: "Featured",
	},
	// {
	// 	title: "PredictX",
	// 	description:
	// 		"Web3 football prediction markets. Stake on match events, vote on outcomes, and win proportional rewards from the pool — powered by a Rust smart contract.",
	// 	tags: ["Next.js", "Rust", "Soroban", "Web3"],
	// 	github: "https://github.com/samieazubike/predictx-web",
	// 	live: "https://v0-football-prediction-market.vercel.app",
	// 	year: "2026",
	// },
	// {
	// 	title: "WaffiGo",
	// 	description:
	// 		"Spend and save on CELO — a dApp for effortless payments with automatic savings baked into every transaction.",
	// 	tags: ["Solidity", "Celo", "Next.js"],
	// 	github: "https://github.com/samieazubike/WaffiGo",
	// 	live: "https://waffi-go.vercel.app",
	// 	year: "2025",
	// },
	// {
	// 	title: "Savium",
	// 	description:
	// 		"An onchain savings protocol — smart contracts that help users build disciplined saving habits with their crypto assets.",
	// 	tags: ["Solidity", "Smart Contracts"],
	// 	github: "https://github.com/samieazubike/savium",
	// 	live: "https://savium-eight.vercel.app",
	// 	year: "2025",
	// },
	// {
	// 	title: "Crowdly",
	// 	description:
	// 		"A crowdfunding platform that connects creators with backers — campaign creation, contributions, and progress tracking end to end.",
	// 	tags: ["Next.js", "TypeScript"],
	// 	github: "https://github.com/samieazubike/crowdly-project",
	// 	live: "https://crowdly-project.vercel.app",
	// 	year: "2025",
	// },
	// {
	// 	title: "Darum Microservice",
	// 	description:
	// 		"A production-style microservices backend built with Java and Spring Boot — service discovery, centralized config, and inter-service communication.",
	// 	tags: ["Java", "Spring Boot", "Microservices"],
	// 	github: "https://github.com/samieazubike/darum-microservice",
	// 	year: "2025",
	// },
];

// TODO: Replace these with your actual work history, companies, and dates.
export const workExperience: WorkExperience[] = [
	{
		role: "Fullstack Software Engineer",
		company: "Freelance / Self-employed",
		period: "2023 — Present",
		description:
			"Building and deploying websites and custom web applications for brands and startups — from design to AWS deployment. Delivered full-stack solutions across Spring Boot, Laravel, and Next.js.",
		stack: ["Next.js", "Spring Boot", "Laravel", "AWS"],
	},
	{
		role: "Software Engineer",
		company: "Easiffy Technologies",
		period: "2025",
		description:
			"Built and deployed Easiffy, a freelance marketplace — a Spring Boot API serving web and mobile with custom messaging and cron-automated order completion, plus a pixel-perfect user dashboard and admin system. Hosted it all on a single optimized AWS instance with PostgreSQL and NGINX.",
		stack: ["Spring Boot", "PostgreSQL", "NGINX", "AWS"],
	},
	{
		role: "Backend Engineer",
		company: "Safebartter",
		period: "2026 — Present",
		description:
			"Backend API development for Nigerian Fintech Escrow Platform",
		stack: ["Laravel", "AWS"],
	},
];

// TODO: Replace these with your actual leadership positions and dates.
export const leadership: LeadershipRole[] = [
	{
		role: "Founder",
		organization: "Nayra",
		period: "2026 — Present",
		description:
			"Building Nayra, a payment-collection platform that lets individuals and organizations create forms with built-in Paystack payments — no gateway account needed, funds settle instantly and non-custodially to their bank.",
	},
	{
		role: "Founder & Builder",
		organization: "Stellar Wave Hub",
		period: "2026 — Present",
		description:
			"Built and maintain the community hub where builders in the Stellar Wave Program showcase their projects and get discovered.",
	},
	{
		role: "Director of Research & Innovation",
		organization: "Nigeria Association of Computing Students (NACOS) National",
		period: "2026 — Present",
		description:
			"Custodian of the association's research and innovation library. I organize tech innovation exhibitions and IT trainings for skill acquisition and empowerment, partner with industry to deliver them, coordinate innovation programs nationwide, and keep members informed on current industry trends.",
	},
	{
		role: "Director of Growth & Retention",
		organization: "Junior Chamber International Nigeria, UNN Chapter",
		period: "2026 — Present",
		description:
			"Driving membership growth and engagement for the chapter — leading recruitment campaigns, onboarding new members, and building retention strategies that keep members active and involved.",
	},
	{
		role: "President",
		organization: "NADESSTU UNN Chapter",
		period: "2025 — Present",
		description:
			"Leading the chapter's executive council — setting the vision, overseeing programs and member welfare, representing the association within and beyond campus, and coordinating initiatives that serve the student community.",
	},
];
