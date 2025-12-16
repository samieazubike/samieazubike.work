"use client";

import {useRef, useState, useEffect} from "react";
import Image from "next/image";
import {ThemeToggle} from "@/components/theme-toggle";
import {GitHubContributions} from "@/components/github-contributions";
import {social} from "@/lib/social";
import gsap from "gsap";
import {useGSAP} from "@gsap/react";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {TechStack} from "@/components/techstack";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Home() {
	const [isLoaded, setIsLoaded] = useState(() => {
		// Check if we're on the client and DOM is already loaded
		if (typeof window !== "undefined") {
			return document.readyState === "complete";
		}
		return false;
	});
	const containerRef = useRef<HTMLDivElement>(null);
	const heroRef = useRef<HTMLElement>(null);
	const headerRef = useRef<HTMLElement>(null);

	useEffect(() => {
		// If already loaded, no need to add listener
		if (isLoaded) return;

		const handleLoad = () => setIsLoaded(true);

		// Check again in case it loaded between render and effect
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

			// Hero image reveal
			gsap.from(".hero-image", {
				scale: 1.2,
				opacity: 0,
				duration: 1.5,
				ease: "power3.out",
			});

			// Hero text animation
			gsap.from(".hero-text", {
				y: 30,
				opacity: 0,
				duration: 1,
				delay: 0.5,
				ease: "power3.out",
			});

			// Avatar animation
			gsap.from(".avatar-container", {
				scale: 0,
				opacity: 0,
				duration: 0.8,
				delay: 0.8,
				ease: "back.out(1.7)",
			});

			// Profile info stagger animation
			gsap.from(".profile-info > *", {
				y: 40,
				opacity: 0,
				duration: 0.8,
				stagger: 0.15,
				delay: 1,
				ease: "power3.out",
			});

			// Social links animation
			gsap.from(".social-link", {
				scale: 0,
				opacity: 0,
				duration: 0.5,
				stagger: 0.1,
				delay: 1.3,
				ease: "back.out(1.7)",
			});

			// Scroll-triggered animations
			gsap.from(".github-section", {
				scrollTrigger: {
					trigger: ".github-section",
					start: "top 80%",
					toggleActions: "play none none reverse",
				},
				y: 60,
				opacity: 0,
				duration: 1,
				ease: "power3.out",
			});

			gsap.from(".cta-section", {
				scrollTrigger: {
					trigger: ".cta-section",
					start: "top 80%",
					toggleActions: "play none none reverse",
				},
				y: 40,
				opacity: 0,
				duration: 0.8,
				ease: "power3.out",
			});

			gsap.from(".cta-button", {
				scrollTrigger: {
					trigger: ".cta-button",
					start: "top 85%",
					toggleActions: "play none none reverse",
				},
				scale: 0.8,
				opacity: 0,
				duration: 0.6,
				delay: 0.2,
				ease: "back.out(1.7)",
			});

			// Footer animation
			gsap.from(".footer-content > *", {
				scrollTrigger: {
					trigger: ".footer-content",
					start: "top 85%",
					toggleActions: "play none none reverse",
				},
				y: 30,
				opacity: 0,
				duration: 0.6,
				stagger: 0.1,
				ease: "power3.out",
			});

			gsap.from(".footer-social", {
				scrollTrigger: {
					trigger: ".footer-social",
					start: "top 90%",
					toggleActions: "play none none reverse",
				},
				scale: 0,
				opacity: 0,
				duration: 0.5,
				stagger: 0.08,
				ease: "back.out(1.7)",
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
				className="md:block hidden fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-white/10"
			>
				<div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
					<h1 className="text-xl font-semibold title-gradient">
						Samie Azubike.
					</h1>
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
			<main className="max-w-4xl mx-auto px-6 pt-6 md:pt-24 pb-16">
				{/* Hero Section */}
				<section ref={heroRef} className="mb-12">
					<div className="relative w-full h-75 rounded-lg overflow-visible mb-8">
						<div className="hero-image relative w-full h-75 rounded-lg overflow-hidden">
							<Image
								src="/coolmountain-BHsrRAhC.jpg"
								alt="Hero background"
								fill
								className="object-cover"
								priority
							/>
							<div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
							<div className="absolute inset-0 flex items-center justify-center">
								<h2 className="hero-text text-xl md:text-2xl font-serif italic text-white text-shadow">
									Build · Ship · Learn · Repeat
								</h2>
							</div>
						</div>

						{/* Profile Section - Overlapping */}
						<div className="avatar-container absolute bottom-0 left-0 translate-y-1/2">
							<div className="relative md:size-38 size-24 rounded-full overflow-hidden border-4 border-black bg-black">
								<Image
									src="/avatar.png"
									alt="Samie Azubike avatar"
									fill
									className="object-cover"
								/>
							</div>
						</div>
					</div>

					<div className="profile-info mt-24">
						<h1 className=" text-[2rem] font-extrabold mb-2">
							Samie Azubike
						</h1>
						<p className="text-lg mb-4 text-foreground/70">
							Fullstack Engineer {"{Springboot, Laravel, Nextjs}"}{" "}
							· Solidity Dev 🧑‍💻
						</p>

						{/* Social Links */}
						<div className="flex items-center gap-4 mb-8">
							{social.map(({url, icon: Icon}) => (
								<a
									key={url}
									href={url}
									target="_blank"
									rel="noopener noreferrer"
									className="social-link text-gray-400 hover:text-white hover:rounded-full p-2.5 hover:bg-foreground/5 duration-300"
								>
									<Icon className="size-5" />
								</a>
							))}
						</div>

						{/* Bio */}
						<div className="prose prose-invert max-w-none">
							<p className="text-foreground/60 leading-relaxed mb-4 text-xl">
								<span className="text-foreground font-semibold">
									I build from scratch.
								</span>{" "}
								experienced full-stack engineer with vast
								knowledge in building and deploying
								applications, whether on shared hosting or cloud
								platforms like AWS. I love writing clean code,
								following best practices, and adhering to
								conventions while developing high-quality
								solutions.
							</p>
						</div>
					</div>
				</section>

				{/* Tech Stack Section */}
				<TechStack />

				{/* GitHub Contributions */}
				<section className="github-section mb-16">
					<h3 className="text-center text-sm text-gray-400 mb-4">
						GitHub Contributions · @samieazubike
					</h3>
					<GitHubContributions />
				</section>

				{/* CTA Section */}
				<section className="cta-section text-center mb-16 space-y-6">
					<p className="text-gray-400">
						If you&apos;ve read this far, you might be interested in
						what I do.
					</p>

					<a
						href="mailto:samieazubike@gmail.com"
						className="cta-button inline-flex items-center justify-center gap-2 bg-foreground rounded-full p-3 px-6 "
					>
						<Image
							src="/avatar.png"
							alt="Samie Azubike avatar"
							width={24}
							height={24}
							className="object-cover size-6 rounded-full"
						/>
						<span className="font-semibold text-base text-background">
							Book a Free Call
						</span>
					</a>
				</section>

				{/* Footer */}
				<footer className="border-t border-gray-800 pt-12">
					<div className="footer-content text-center mb-8">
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
								className="footer-social flex items-center justify-center w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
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
