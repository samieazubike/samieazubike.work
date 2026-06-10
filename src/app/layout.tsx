import type {Metadata} from "next";
import localFont from "next/font/local";
import {QueryProvider} from "@/providers/query-provider";
import "./globals.css";
import FloatingNavbar from "@/components/floating-navbar";
import Script from "next/script";

const ppMori = localFont({
	src: [
		{
			path: "../assets/PPMori-Regular-6bb61d596e0dba2493a19a52125e0efb.woff2",
			weight: "400",
			style: "normal",
		},
		{
			path: "../assets/PPMori-SemiBold-7106ecdcd29b1d0066e93576a8e7d64d.woff2",
			weight: "600",
			style: "normal",
		},
	],
	variable: "--font-mori",
});

const ppFraktionMono = localFont({
	src: "../assets/PPFraktionMono-Bold-2a9840e2a87e47e9460526495f34ea18.woff",
	weight: "700",
	style: "normal",
	variable: "--font-fraktion-mono",
});

export const metadata: Metadata = {
	metadataBase: new URL("https://samieazubike.work"),
	title: {
		default:
			"Samie Azubike | Fullstack Software Engineer in Enugu, Nigeria",
		template: "%s | Samie Azubike",
	},
	description:
		"Samie Azubike is a Fullstack Software Engineer based in Enugu State, Nigeria. Specializing in Spring Boot, Laravel, Next.js, and Solidity. Hire a top web developer for your brand or startup. Student entrepreneur building scalable solutions.",
	keywords: [
		"Software Engineer Enugu",
		"Fullstack Engineer Nigeria",
		"Web Developer Enugu State",
		"Software Developer South East Nigeria",
		"Hire Fullstack Developer Nigeria",
		"Next.js Developer Nigeria",
		"Spring Boot Developer",
		"Laravel Developer Nigeria",
		"Solidity Developer",
		"Student Entrepreneur Nigeria",
		"Student Founder",
		"Build website for brand",
		"Web Developer for hire",
		"Freelance Developer Nigeria",
		"React Developer Enugu",
		"Backend Developer Nigeria",
		"Frontend Developer Enugu",
		"Samie Azubike",
		"Best Software Engineer Nigeria",
		"Top Web Developer Enugu",
	],
	authors: [{name: "Samie Azubike", url: "https://samieazubike.work"}],
	creator: "Samie Azubike",
	publisher: "Samie Azubike",
	formatDetection: {
		email: true,
		address: true,
		telephone: true,
	},
	openGraph: {
		type: "website",
		locale: "en_NG",
		url: "https://samieazubike.work",
		siteName: "Samie Azubike - Fullstack Engineer",
		title: "Samie Azubike | Fullstack Software Engineer in Enugu, Nigeria",
		description:
			"Fullstack Software Engineer based in Enugu State, Nigeria. Specializing in Spring Boot, Laravel, Next.js & Solidity. Available for hire - Let's build your next project!",
		images: [
			{
				url: "/og-image.png",
				width: 1200,
				height: 630,
				alt: "Samie Azubike - Fullstack Software Engineer",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Samie Azubike | Fullstack Software Engineer in Enugu, Nigeria",
		description:
			"Fullstack Engineer specializing in Spring Boot, Laravel, Next.js & Solidity. Student entrepreneur building scalable solutions. Hire me for your next project!",
		creator: "@samieazubike",
		images: ["/og-image.png"],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	alternates: {
		canonical: "https://samieazubike.work",
	},
	category: "Technology",
	verification: {
		// Add your verification codes when you have them
		// google: "your-google-verification-code",
		// yandex: "your-yandex-verification-code",
	},
};

// JSON-LD structured data for better SEO
const jsonLd = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: "Samie Azubike",
	url: "https://samieazubike.work",
	image: "https://samieazubike.work/avatar.png",
	sameAs: [
		"https://github.com/samieazubike",
		"https://x.com/samieazubike",
		"https://linkedin.com/in/samieazubike",
	],
	jobTitle: "Fullstack Software Engineer",
	worksFor: {
		"@type": "Organization",
		name: "Freelance / Self-employed",
	},
	description:
		"Fullstack Software Engineer specializing in Spring Boot, Laravel, Next.js, and Solidity. Student entrepreneur based in Enugu State, Nigeria.",
	address: {
		"@type": "PostalAddress",
		addressLocality: "Enugu",
		addressRegion: "Enugu State",
		addressCountry: "Nigeria",
	},
	alumniOf: {
		"@type": "EducationalOrganization",
		name: "University of Nigeria, Nsukka",
	},
	knowsAbout: [
		"Web Development",
		"Full Stack Development",
		"Spring Boot",
		"Laravel",
		"Next.js",
		"React",
		"TypeScript",
		"Solidity",
		"Smart Contracts",
		"AWS",
		"Cloud Computing",
	],
	hasOccupation: {
		"@type": "Occupation",
		name: "Software Engineer",
		occupationLocation: {
			"@type": "City",
			name: "Enugu",
			containedInPlace: {
				"@type": "State",
				name: "Enugu State",
				containedInPlace: {
					"@type": "Country",
					name: "Nigeria",
				},
			},
		},
	},
};

const websiteJsonLd = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	name: "Samie Azubike",
	alternateName: ["samieazubike.work", "Samie Azubike Portfolio"],
	url: "https://samieazubike.work",
};

const serviceJsonLd = {
	"@context": "https://schema.org",
	"@type": "Service",
	serviceType: "Web Development",
	provider: {
		"@type": "Person",
		name: "Samie Azubike",
		url: "https://samieazubike.work",
	},
	areaServed: [
		{
			"@type": "City",
			name: "Enugu",
		},
		{
			"@type": "State",
			name: "Enugu State",
		},
		{
			"@type": "Country",
			name: "Nigeria",
		},
		{
			"@type": "Place",
			name: "Worldwide",
		},
	],
	description:
		"Professional web development services including custom websites, web applications, and full-stack solutions for brands and startups.",
	offers: {
		"@type": "Offer",
		description: "Website development for your brand or business",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<head>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}
				/>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(serviceJsonLd),
					}}
				/>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(websiteJsonLd),
					}}
				/>

				<Script
					async
					src="https://www.googletagmanager.com/gtag/js?id=G-D7PSM8DWF0"
				/>
				<script
					dangerouslySetInnerHTML={{
						__html: `
							window.dataLayer = window.dataLayer || [];
							function gtag(){dataLayer.push(arguments);}
							gtag('js', new Date());
							gtag('config', 'G-D7PSM8DWF0');
						`,
					}}
				/>
				<meta name="geo.region" content="NG-EN" />
				<meta name="geo.placename" content="Enugu" />
				<meta name="geo.position" content="6.4584;7.5464" />
				<meta name="ICBM" content="6.4584, 7.5464" />
			</head>
			<body
				className={`${ppMori.variable} ${ppFraktionMono.variable} antialiased`}
			>
				<QueryProvider>
					{children}
					<FloatingNavbar />
				</QueryProvider>
			</body>
		</html>
	);
}
