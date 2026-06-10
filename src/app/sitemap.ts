import type {MetadataRoute} from "next";

export default function sitemap(): MetadataRoute.Sitemap {
	const baseUrl = "https://samieazubike.work";

	return [
		{
			url: baseUrl,
			lastModified: new Date(),
			changeFrequency: "weekly",
			priority: 1,
		},
		{
			url: `${baseUrl}/proof-of-work`,
			lastModified: new Date(),
			changeFrequency: "monthly",
			priority: 0.8,
		},
		// Add more pages as your site grows
		// {
		// 	url: `${baseUrl}/projects`,
		// 	lastModified: new Date(),
		// 	changeFrequency: "monthly",
		// 	priority: 0.8,
		// },
		// {
		// 	url: `${baseUrl}/blog`,
		// 	lastModified: new Date(),
		// 	changeFrequency: "weekly",
		// 	priority: 0.8,
		// },
	];
}
