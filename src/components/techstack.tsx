"use client";

import {useRef} from "react";
import gsap from "gsap";
import {useGSAP} from "@gsap/react";
import {
	Git,
	Java,
	Spring,
	NextJs,
	React,
	TypeScript,
	TailwindCSS,
	PostgreSQL,
	Postman,
	MySQL,
	Docker,
	Laravel,
	AWS,
	Figma,
} from "developer-icons";

gsap.registerPlugin(useGSAP);

const techStack = [
	{name: "React", icon: React},
	{name: "Next.js", icon: NextJs},
	{name: "TypeScript", icon: TypeScript},
	{name: "Tailwind CSS", icon: TailwindCSS},
	{name: "Java", icon: Java},
	{name: "Springboot", icon: Spring},
	{name: "Laravel", icon: Laravel},
	{name: "Postman", icon: Postman},
	{name: "Git", icon: Git},
	{name: "PostgreSQL", icon: PostgreSQL},
	{name: "MySQL", icon: MySQL},
	{name: "Docker", icon: Docker},
	{name: "AWS", icon: AWS},
	{name: "Figma", icon: Figma},
];

const TechIcon = ({icon: Icon}: (typeof techStack)[0]) => {
	// Default emoji icon
	return <Icon className="w-10 h-10 text-foreground" />;
};

export const TechStack = () => {
	const scrollerRef = useRef<HTMLDivElement>(null);
	const containerRef = useRef<HTMLDivElement>(null);
	const tweenRef = useRef<gsap.core.Tween | null>(null);

	useGSAP(
		() => {
			const scroller = scrollerRef.current;
			if (!scroller) return;

			// Get the width of one set of items
			const scrollWidth = scroller.scrollWidth / 2;

			// Create the infinite scroll animation
			tweenRef.current = gsap.to(scroller, {
				x: -scrollWidth,
				duration: 20,
				ease: "none",
				repeat: -1,
				modifiers: {
					x: gsap.utils.unitize((x) => parseFloat(x) % scrollWidth),
				},
			});
		},
		{scope: containerRef}
	);

	const handleMouseEnter = () => {
		// tweenRef.current?.pause();
	};

	const handleMouseLeave = () => {
		// tweenRef.current?.resume();
	};

	return (
		<section className="py-12">
			<h2 className="text-xl font-bold text-foreground mb-2">
				Tech stack i use
			</h2>
			<p className="text-foreground/70 text-base mb-8">
				Tools and technologies I work with to ship meaningful products.
			</p>

			<div
				ref={containerRef}
				className="relative overflow-hidden"
				onMouseEnter={handleMouseEnter}
				onMouseLeave={handleMouseLeave}
			>
				{/* Gradient masks */}
				<div className="absolute left-0 top-0 bottom-0 w-16 bg-linear-to-r from-background to-transparent z-10" />
				<div className="absolute right-0 top-0 bottom-0 w-16 bg-linear-to-l from-background to-transparent z-10" />

				{/* Scrolling container */}
				<div ref={scrollerRef} className="flex">
					{[...techStack, ...techStack].map((tech, index) => (
						<div
							key={`${tech.name}-${index}`}
							className="flex flex-col items-center justify-center min-w-25 px-4 py-4 hover:bg-foreground/5 rounded-xl transform hover:scale-110 transition-all duration-200 hover:drop-shadow-2xl"
						>
							<TechIcon icon={tech.icon} name={tech.name} />
							<span className="text-xs text-text-muted whitespace-nowrap mt-2">
								{tech.name}
							</span>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};
