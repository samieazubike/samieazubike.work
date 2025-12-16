"use client";

import {type FC, useState, useEffect} from "react";
import {Home, GraduationCap, Code} from "lucide-react";
import {cn} from "@/lib/utils";

interface NavItem {
	id: string;
	icon: React.ReactNode;
	label: string;
}

const navItems: NavItem[] = [
	{id: "home", icon: <Home className="w-5 h-5" />, label: "Home"},
	{
		id: "education",
		icon: <GraduationCap className="w-5 h-5" />,
		label: "Work",
	},
	{id: "skills", icon: <Code className="w-5 h-5" />, label: "Blogs"},
];

const FloatingNavbar: FC = () => {
	const [activeSection, setActiveSection] = useState("home");

	useEffect(() => {
		const handleScroll = () => {
			const sections = navItems.map((item) =>
				document.getElementById(item.id)
			);
			const scrollPosition = window.scrollY + window.innerHeight / 2;

			for (let i = sections.length - 1; i >= 0; i--) {
				const section = sections[i];
				if (section && section.offsetTop <= scrollPosition) {
					setActiveSection(navItems[i].id);
					break;
				}
			}
		};

		window.addEventListener("scroll", handleScroll);
		handleScroll();

		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const scrollToSection = (sectionId: string) => {
		const element = document.getElementById(sectionId);
		if (element) {
			element.scrollIntoView({
				behavior: "smooth",
				block: "start",
			});
		}
	};

	return (
		<nav className="md:hidden fixed bottom-8 left-1/2 -translate-x-1/2 bg-white/5  backdrop-blur-xl  dark:border-gray-700 rounded-full px-3 py-2 flex items-center justify-center gap-2 shadow-lg dark:shadow-[0_4px_16px_rgba(0,0,0,0.4)] z-1000 transition-all duration-200 ease-out hover:shadow-xl dark:hover:shadow-[0_6px_24px_rgba(0,0,0,0.5)] hover:-translate-x-1/2 hover:-translate-y-0.5 sm:max-w-[calc(100vw-24px)]">
			{navItems.map((item) => (
				<button
					key={item.id}
					onClick={() => scrollToSection(item.id)}
					aria-label={item.label}
					className={cn(
						"rounded-full px-4 py-2 flex items-center justify-center transition-all duration-200 ease-out shrink-0",
						{
							"bg-black dark:bg-gray-200 text-white dark:text-[#0f1115]":
								activeSection === item.id,
							"bg-transparent text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white":
								activeSection !== item.id,
						}
					)}
				>
					{item.label}
				</button>
			))}
		</nav>
	);
};

export default FloatingNavbar;
