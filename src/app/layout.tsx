import type {Metadata} from "next";
import localFont from "next/font/local";
import {QueryProvider} from "@/providers/query-provider";
import "./globals.css";
import FloatingNavbar from "@/components/floating-navbar";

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
	title: "Samie Azubike | Developer & Builder",
	description:
		"Software Engineer specializing in Java, Spring Boot, TypeScript, and Next.js. Building scalable solutions and crafting exceptional digital experiences.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body
				className={`${ppMori.variable} ${ppFraktionMono.variable} antialiased`}
			>
        <QueryProvider>{children}
          <FloatingNavbar/>
        </QueryProvider>
			</body>
		</html>
	);
}
