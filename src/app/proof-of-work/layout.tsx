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

const breadcrumbJsonLd = {
	"@context": "https://schema.org",
	"@type": "BreadcrumbList",
	itemListElement: [
		{
			"@type": "ListItem",
			position: 1,
			name: "Home",
			item: "https://samieazubike.work",
		},
		{
			"@type": "ListItem",
			position: 2,
			name: "Proof of Work",
			item: "https://samieazubike.work/proof-of-work",
		},
	],
};

export default function ProofOfWorkLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(breadcrumbJsonLd),
				}}
			/>
			{children}
		</>
	);
}
