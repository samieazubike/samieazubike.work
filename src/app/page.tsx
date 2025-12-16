
import Image from "next/image";
import {ThemeToggle} from "@/components/theme-toggle";
import {GitHubContributions} from "@/components/github-contributions";
import {social} from "@/lib/social";
import gsap from "gsap";
import {useGSAP} from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function Home() {
	return (
		<div className="min-h-screen">
			{/* Header */}
			<header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-white/10">
				<div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
					<h1 className="text-xl font-semibold">Samie Azubike.</h1>
					<nav className="flex items-center gap-6">
						<a
							href="#proof-of-work"
							className="text-sm text-gray-400 hover:text-white transition-colors"
						>
							Proof of Work
						</a>
						<a
							href="#blogs"
							className="text-sm text-gray-400 hover:text-white transition-colors"
						>
							Blogs
						</a>
						<ThemeToggle />
					</nav>
				</div>
			</header>

			{/* Main Content */}
			<main className="max-w-4xl mx-auto px-6 pt-24 pb-16">
				{/* Hero Section */}
				<section className="mb-12">
					<div className="relative w-full h-75 rounded-lg overflow-visible mb-8">
						<div className="relative w-full h-75 rounded-lg overflow-hidden">
							<Image
								src="/coolmountain-BHsrRAhC.jpg"
								alt="Hero background"
								fill
								className="object-cover"
								priority
							/>
							<div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
							<div className="absolute inset-0 flex items-center justify-center">
								<h2 className="text-xl md:text-2xl font-serif italic text-white text-shadow">
									Build · Ship · Learn · Repeat
								</h2>
							</div>
						</div>

						{/* Profile Section - Overlapping */}
						<div className="absolute bottom-0 left-0 translate-y-1/2">
							<div className="relative size-38 rounded-full overflow-hidden border-4 border-black bg-black">
								<Image
									src="/avatar.png"
									alt="Samie Azubike avatar"
									fill
									className="object-cover"
								/>
							</div>
						</div>
					</div>

					<div className="mt-24">
						<h1 className="text-4xl font-bold mb-2">
							Samie Azubike
						</h1>
						<p className="text-xl mb-4">
              Fullstack Engineer {"{Springboot, Laravel, Nextjs}"} ·
							Solidity Dev 🧑‍💻
						</p>

						{/* Social Links */}
						<div className="flex items-center gap-4 mb-8">
							{social.map(({url, icon: Icon}) => (
								<a
									key={url}
									href={url}
									target="_blank"
									rel="noopener noreferrer"
									className="text-gray-400 hover:text-white hover:rounded-full p-2.5 hover:bg-foreground/5 duration-300"
								>
									<Icon className="size-5" />
								</a>
							))}
						</div>

						{/* Bio */}
						<div className="prose prose-invert max-w-none">
							<p className="text-gray-300 leading-relaxed mb-4 text-xl">
								<span className="font-semibold text-white">
									I build from scratch.
								</span>{" "}
								frontend, backend, full-stack, and AI-powered
								applications end-to-end from UI/UX and
								deployment to continuous user feedback. I
								prioritize outcomes over buzzwords, focusing on
								products that deliver real value.
							</p>
						</div>
					</div>
				</section>

				{/* Tech Stack Section */}
				<section className="mb-16">
					<h3 className="text-sm font-semibold text-gray-400 mb-2">
						Tech stack I use
					</h3>
					<p className="text-gray-300 mb-6">
						Tools and technologies I work with to ship meaningful
						products.
					</p>

					<div className="flex flex-wrap items-center gap-8">
						<div className="flex flex-col items-center gap-2">
							<svg
								className="w-12 h-12"
								viewBox="0 0 24 24"
								fill="currentColor"
							>
								<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
							</svg>
							<span className="text-xs text-gray-400">
								Next.js
							</span>
						</div>

						<div className="flex flex-col items-center gap-2">
							<svg
								className="w-12 h-12 text-cyan-400"
								viewBox="0 0 24 24"
								fill="currentColor"
							>
								<path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
							</svg>
							<span className="text-xs text-gray-400">
								Tailwind CSS
							</span>
						</div>

						<div className="flex flex-col items-center gap-2">
							<svg
								className="w-12 h-12 text-blue-500"
								viewBox="0 0 24 24"
								fill="currentColor"
							>
								<path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-.84 4.67h1.68v8.36h5.5v1.52H11.16V4.67z" />
							</svg>
							<span className="text-xs text-gray-400">
								PostgreSQL
							</span>
						</div>

						<div className="flex flex-col items-center gap-2">
							<svg
								className="w-12 h-12 text-green-500"
								viewBox="0 0 24 24"
								fill="currentColor"
							>
								<path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z" />
							</svg>
							<span className="text-xs text-gray-400">
								MongoDB
							</span>
						</div>

						<div className="flex flex-col items-center gap-2">
							<svg
								className="w-12 h-12 text-blue-400"
								viewBox="0 0 24 24"
								fill="currentColor"
							>
								<path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z" />
							</svg>
							<span className="text-xs text-gray-400">
								Python
							</span>
						</div>

						<div className="flex flex-col items-center gap-2">
							<svg
								className="w-12 h-12 text-blue-400"
								viewBox="0 0 24 24"
								fill="currentColor"
							>
								<path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338 0-.676.03-1.01.072-1.275.127-1.977.551-1.977.551s1.074.154 1.977.154c.903 0 1.977-.154 1.977-.154s.904-.369 1.977-.369c1.074 0 1.977.369 1.977.369l.154-.369s-.654-.51-1.977-.51z" />
							</svg>
							<span className="text-xs text-gray-400">
								Docker
							</span>
						</div>
					</div>
				</section>

				{/* GitHub Contributions */}
				<section className="mb-16">
					<h3 className="text-center text-sm text-gray-400 mb-4">
						GitHub Contributions · @samieazubike
					</h3>
					<GitHubContributions />
				</section>

				{/* CTA Section */}
				<section className="text-center mb-16">
					<p className="text-gray-400">
						If you&apos;ve read this far, you might be interested in
						what I do.
					</p>
				</section>

				{/* Footer */}
				<footer className="border-t border-gray-800 pt-12">
					<div className="text-center mb-8">
						<h3 className="text-lg font-semibold mb-2">
							Let&apos;s connect
						</h3>
						<p className="text-gray-400 text-sm">
							Find me on these platforms
						</p>
					</div>

					<div className="flex items-center justify-center gap-8 mb-8">
						{social.map(({url, icon: Icon}, key) => (
							<a
								key={key}
								href={url}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center justify-center w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
								aria-label="GitHub"
							>
								<Icon className="w-5 h-5" />
							</a>
						))}
					</div>

					<p className="text-center text-sm text-gray-500">
						© {new Date().getFullYear()} Samie Azubike.
					</p>
				</footer>
			</main>
		</div>
	);
}
