import type {MetadataRoute} from "next";

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: "Samie Azubike - Fullstack Software Engineer",
		short_name: "Samie Azubike",
		description:
			"Fullstack Software Engineer in Enugu, Nigeria. Specializing in Spring Boot, Laravel, Next.js & Solidity.",
		start_url: "/",
		display: "standalone",
		background_color: "#000000",
		theme_color: "#000000",
		icons: [
			{
				src: "/favicon.ico",
				sizes: "any",
				type: "image/x-icon",
			},
			{
				src: "/icon-192.png",
				sizes: "192x192",
				type: "image/png",
			},
			{
				src: "/icon-512.png",
				sizes: "512x512",
				type: "image/png",
			},
		],
	};
}
