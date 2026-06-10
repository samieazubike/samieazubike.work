"use client";

import {useRef, useState, useEffect} from "react";
import Link from "next/link";
import Image from "next/image";
import {useQuery} from "@tanstack/react-query";
import {ArrowUpRight, GithubIcon} from "lucide-react";
import {ThemeToggle} from "@/components/theme-toggle";
import {social} from "@/lib/social";
import {fetchGithubContributions} from "@/lib/github-api";
import {projects, leadership, workExperience} from "@/lib/proof-of-work";
import gsap from "gsap";
import {useGSAP} from "@gsap/react";
import {ScrollTrigger} from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ProofOfWork() {
	const [isLoaded, setIsLoaded] = useState(() => {
		if (typeof window !== "undefined") {
			return document.readyState === "complete";
		}
		return false;
	});
	const containerRef = useRef<HTMLDivElement>(null);
	const headerRef = useRef<HTMLElement>(null);

	const {data: contributions} = useQuery<{
		totalContributions: number;
		totalCommits: number;
	}>({
		queryKey: ["github-contributions", "samieazubike"],
		queryFn: () => fetchGithubContributions("samieazubike"),
		staleTime: 1000 * 60 * 60, // 1 hour
		retry: 2,
	});

	useEffect(() => {
		if (isLoaded) return;

		const handleLoad = () => setIsLoaded(true);

		if (document.readyState === "complete") {
			handleLoad();
			return;
		}

		window.addEventListener("load", handleLoad);
		return () => window.removeEventListener("load", handleLoad);
	}, [isLoaded]);

	useGSAP(
		() => {
			if (!isLoaded) return;

			// Header animation
			gsap.from(headerRef.current, {
				y: -100,
				opacity: 0,
				duration: 1,
				ease: "power3.out",
			});

			// Page hero stagger
			gsap.from(".pow-hero > *", {
				y: 40,
				opacity: 0,
				duration: 0.8,
				stagger: 0.15,
				delay: 0.3,
				ease: "power3.out",
			});

			// Stats counter animation
			gsap.from(".pow-stat", {
				scale: 0.8,
				opacity: 0,
				duration: 0.6,
				stagger: 0.1,
				delay: 0.8,
				ease: "back.out(1.7)",
			});

			// Project cards scroll reveal
			gsap.utils.toArray<HTMLElement>(".pow-project").forEach((el) => {
				gsap.from(el, {
					scrollTrigger: {
						trigger: el,
						start: "top 85%",
						toggleActions: "play none none reverse",
					},
					y: 50,
					opacity: 0,
					duration: 0.8,
					ease: "power3.out",
				});
			});

			// Work experience & leadership timeline reveal
			gsap.utils
				.toArray<HTMLElement>(".pow-experience, .pow-leadership")
				.forEach((el) => {
					gsap.from(el, {
						scrollTrigger: {
							trigger: el,
							start: "top 85%",
							toggleActions: "play none none reverse",
						},
						x: -40,
						opacity: 0,
						duration: 0.8,
						ease: "power3.out",
					});
				});

			// Section headings
			gsap.utils.toArray<HTMLElement>(".pow-section-head").forEach((el) => {
				gsap.from(el, {
					scrollTrigger: {
						trigger: el,
						start: "top 85%",
						toggleActions: "play none none reverse",
					},
					y: 30,
					opacity: 0,
					duration: 0.8,
					ease: "power3.out",
				});
			});

			// CTA
			gsap.from(".cta-section", {
				scrollTrigger: {
					trigger: ".cta-section",
					start: "top 85%",
					toggleActions: "play none none reverse",
				},
				y: 40,
				opacity: 0,
				duration: 0.8,
				ease: "power3.out",
			});
		},
		{scope: containerRef, dependencies: [isLoaded]}
	);

	return (
		<div
			ref={containerRef}
			className={`min-h-screen transition-opacity duration-300 ${
				isLoaded ? "opacity-100" : "opacity-0"
			}`}
		>
			{/* Header */}
			<header
				ref={headerRef}
				className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-white/10"
			>
				<div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
					<Link href="/" className="text-xl font-semibold title-gradient">
						Samie Azubike.
					</Link>
					<nav className="flex items-center gap-6">
						<Link
							href="/"
							className="text-sm text-gray-400 hover:text-white transition-colors"
						>
							Home
						</Link>
						<Link
							href="/blogs"
							className="md:block hidden text-sm text-gray-400 hover:text-white transition-colors"
						>
							Blogs
						</Link>
						<ThemeToggle />
					</nav>
				</div>
			</header>

			{/* Main Content */}
			<main className="max-w-4xl mx-auto px-6 pt-28 md:pt-36 pb-16">
				{/* Page Hero */}
				<section className="pow-hero mb-20" aria-label="Proof of work introduction">
					<p className="font-fraktion text-sm tracking-[0.3em] title-gradient mb-4 uppercase">
						Proof of Work
					</p>
					<h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
						Don&apos;t take my word for it.{" "}
						<span className="title-gradient">Check the commits.</span>
					</h1>
					<p className="text-foreground/60 text-xl leading-relaxed max-w-2xl mb-12">
						Every project here was built, shipped, and deployed by me.
						My core strengths:{" "}
						<strong className="text-foreground">Spring Boot</strong>{" "}
						backends, <strong className="text-foreground">Laravel</strong>{" "}
						applications,{" "}
						<strong className="text-foreground">Next.js</strong>{" "}
						frontends, and{" "}
						<strong className="text-foreground">
							blockchain development
						</strong>{" "}
						across Stellar, Celo, and Base. This is what{" "}
						<strong className="text-foreground">
							Build · Ship · Learn · Repeat
						</strong>{" "}
						looks like in practice.
					</p>

					{/* Stats */}
					<div className="grid grid-cols-3 gap-4 max-w-lg">
						<div className="pow-stat text-center p-4 rounded-xl bg-white/5 border border-white/10">
							<p className="font-fraktion text-3xl title-gradient">
								{projects.length}+
							</p>
							<p className="text-xs text-gray-400 mt-1">
								Products Shipped
							</p>
						</div>
						<div className="pow-stat text-center p-4 rounded-xl bg-white/5 border border-white/10">
							<p className="font-fraktion text-3xl title-gradient">
								{contributions?.totalCommits
									? `${contributions.totalCommits.toLocaleString()}+`
									: "—"}
							</p>
							<p className="text-xs text-gray-400 mt-1">
								Commits This Year
							</p>
						</div>
						<div className="pow-stat text-center p-4 rounded-xl bg-white/5 border border-white/10">
							<p className="font-fraktion text-3xl title-gradient">
								{leadership.length}
							</p>
							<p className="text-xs text-gray-400 mt-1">
								Leadership Roles
							</p>
						</div>
					</div>
				</section>

				{/* Projects */}
				<section className="mb-24" aria-label="Shipped projects">
					<div className="pow-section-head mb-10">
						<h2 className="text-xl font-bold text-foreground mb-2">
							Shipped Projects
						</h2>
						<p className="text-foreground/70 text-base">
							Real products, live on the internet. Click through —
							they all work.
						</p>
					</div>

					<div className="flex flex-col gap-6">
						{projects.map((project, index) => (
							<article
								key={project.title}
								className="pow-project group relative border border-white/10 rounded-xl p-6 md:p-8 hover:bg-foreground/5 transition-colors duration-300"
							>
								<div className="flex items-start gap-5">
									<span className="font-fraktion text-2xl md:text-3xl title-gradient shrink-0 leading-none pt-1">
										{String(index + 1).padStart(2, "0")}
									</span>
									<div className="flex-1 min-w-0">
										<div className="flex items-center gap-3 mb-2 flex-wrap">
											<h3 className="text-lg md:text-xl font-semibold text-foreground">
												{project.title}
											</h3>
											{project.highlight && (
												<span className="font-fraktion text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-full bg-white/5 border border-white/10 title-gradient">
													{project.highlight}
												</span>
											)}
											<span className="text-xs text-gray-500 ml-auto shrink-0">
												{project.year}
											</span>
										</div>
										<p className="text-foreground/60 leading-relaxed mb-4">
											{project.description}
										</p>
										<div className="flex items-center gap-2 flex-wrap">
											{project.tags.map((tag) => (
												<span
													key={tag}
													className="text-xs text-gray-400 px-3 py-1 rounded-full bg-white/5"
												>
													{tag}
												</span>
											))}
											<span className="flex items-center gap-1 ml-auto">
												{project.github && (
													<a
														href={project.github}
														target="_blank"
														rel="noopener noreferrer"
														aria-label={`${project.title} source code on GitHub`}
														className="text-gray-400 hover:text-white p-2.5 hover:bg-foreground/5 rounded-full duration-300"
													>
														<GithubIcon className="size-4" />
													</a>
												)}
												{project.live && (
													<a
														href={project.live}
														target="_blank"
														rel="noopener noreferrer"
														aria-label={`${project.title} live site`}
														className="text-gray-400 hover:text-white p-2.5 hover:bg-foreground/5 rounded-full duration-300"
													>
														<ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
													</a>
												)}
											</span>
										</div>
									</div>
								</div>
							</article>
						))}
					</div>

					<p className="text-center text-sm text-gray-500 mt-8">
						More on{" "}
						<a
							href="https://github.com/samieazubike"
							target="_blank"
							rel="noopener noreferrer"
							className="text-foreground underline underline-offset-4 hover:no-underline"
						>
							GitHub @samieazubike
						</a>
					</p>
				</section>

				{/* Work Experience */}
				<section className="mb-24" aria-label="Work experience">
					<div className="pow-section-head mb-10">
						<h2 className="text-xl font-bold text-foreground mb-2">
							Work Experience
						</h2>
						<p className="text-foreground/70 text-base">
							Where I&apos;ve worked and what I built there.
						</p>
					</div>

					<div className="relative flex flex-col gap-10 pl-8 border-l border-white/10">
						{workExperience.map((item) => (
							<div
								key={`${item.role}-${item.company}`}
								className="pow-experience relative"
							>
								<span
									className="absolute -left-[2.3rem] top-1.5 size-3 rounded-full"
									style={{background: "var(--color-gradient)"}}
								/>
								<p className="font-fraktion text-xs tracking-widest text-gray-500 uppercase mb-1">
									{item.period}
								</p>
								<h3 className="text-lg font-semibold text-foreground">
									{item.role}{" "}
									<span className="text-foreground/50 font-normal">
										· {item.company}
									</span>
								</h3>
								<p className="text-foreground/60 leading-relaxed mt-2 max-w-2xl">
									{item.description}
								</p>
								<div className="flex items-center gap-2 flex-wrap mt-3">
									{item.stack.map((tech) => (
										<span
											key={tech}
											className="text-xs text-gray-400 px-3 py-1 rounded-full bg-white/5"
										>
											{tech}
										</span>
									))}
								</div>
							</div>
						))}
					</div>
				</section>

				{/* Leadership */}
				<section className="mb-24" aria-label="Leadership positions">
					<div className="pow-section-head mb-10">
						<h2 className="text-xl font-bold text-foreground mb-2">
							Leadership
						</h2>
						<p className="text-foreground/70 text-base">
							Where I&apos;ve led, organized, and built communities —
							not just code.
						</p>
					</div>

					<div className="relative flex flex-col gap-10 pl-8 border-l border-white/10">
						{leadership.map((item) => (
							<div key={item.role} className="pow-leadership relative">
								<span
									className="absolute -left-[2.3rem] top-1.5 size-3 rounded-full"
									style={{background: "var(--color-gradient)"}}
								/>
								<p className="font-fraktion text-xs tracking-widest text-gray-500 uppercase mb-1">
									{item.period}
								</p>
								<h3 className="text-lg font-semibold text-foreground">
									{item.role}{" "}
									<span className="text-foreground/50 font-normal">
										· {item.organization}
									</span>
								</h3>
								<p className="text-foreground/60 leading-relaxed mt-2 max-w-2xl">
									{item.description}
								</p>
							</div>
						))}
					</div>
				</section>

				{/* CTA Section */}
				<section
					className="cta-section text-center mb-16 space-y-6"
					aria-label="Contact me"
				>
					<h3 className="text-xl font-semibold text-foreground">
						Want Work Like This on Your Project?
					</h3>
					<p className="text-foreground/60 max-w-md mx-auto">
						I bring the same energy to client work — clean code, real
						deployments, no excuses. Let&apos;s talk.
					</p>

					<a
						href="mailto:samieazubike@gmail.com"
						className="inline-flex items-center justify-center gap-2 bg-foreground rounded-full p-3 px-6"
						aria-label="Book a free consultation call with Samie Azubike"
					>
						<Image
							src="/avatar.png"
							alt="Samie Azubike - Fullstack Engineer"
							width={24}
							height={24}
							className="object-cover size-6 rounded-full"
						/>
						<span className="font-semibold text-base text-background">
							Hire Me / Book a Free Call
						</span>
					</a>
				</section>

				{/* Footer */}
				<footer
					className="border-t border-gray-800 pt-12"
					role="contentinfo"
				>
					<nav
						className="flex items-center justify-center gap-8 mb-8"
						aria-label="Social media links"
					>
						{social.map(({url, icon: Icon, name}, key) => (
							<a
								key={key}
								href={url}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center justify-center w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
								aria-label={`Follow Samie Azubike on ${
									name || "social media"
								}`}
							>
								<Icon className="w-5 h-5" />
							</a>
						))}
					</nav>

					<p className="text-center text-sm text-gray-500">
						© {new Date().getFullYear()} Samie Azubike · Software
						Engineer in Nigeria
					</p>
				</footer>
			</main>
		</div>
	);
}
