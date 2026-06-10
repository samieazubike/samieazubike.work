import type {Metadata} from "next";

export const metadata: Metadata = {
	title: "Proof of Work",
	description:
		"Shipped projects and leadership positions of Samie Azubike — full-stack apps, smart contracts on Stellar and Celo, Spring Boot microservices, and community building in Nigeria.",
	alternates: {
		canonical: "https://samieazubike.work/proof-of-work",
	},
	openGraph: {
		title: "Proof of Work | Samie Azubike",
		description:
			"Real products, live on the internet. Projects and leadership positions of Samie Azubike, Fullstack Software Engineer.",
		url: "https://samieazubike.work/proof-of-work",
	},
};

export default function ProofOfWorkLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return children;
}
