import type {Metadata} from "next";

export const metadata: Metadata = {
	title: "Blogs",
	description:
		"Articles and write-ups by Samie Azubike on full-stack development, Spring Boot, Laravel, Next.js, and blockchain engineering.",
	// TODO: Remove noindex once the blog has real content.
	robots: {
		index: false,
		follow: true,
	},
};

export default function Blogs() {
	return <div>Blogs</div>;
}
