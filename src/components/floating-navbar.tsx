"use client";

import {type FC} from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {cn} from "@/lib/utils";

interface NavItem {
	href: string;
	label: string;
}

const navItems: NavItem[] = [
	{href: "/", label: "Home"},
	{href: "/proof-of-work", label: "Work"},
	{href: "/blogs", label: "Blogs"},
];

const FloatingNavbar: FC = () => {
	const pathname = usePathname();

	const isActive = (href: string) =>
		href === "/" ? pathname === "/" : pathname.startsWith(href);

	return (
		<nav className="md:hidden fixed bottom-8 left-1/2 -translate-x-1/2 bg-white/5  backdrop-blur-xl  dark:border-gray-700 rounded-full px-3 py-2 flex items-center justify-center gap-2 shadow-lg dark:shadow-[0_4px_16px_rgba(0,0,0,0.4)] z-1000 transition-all duration-200 ease-out hover:shadow-xl dark:hover:shadow-[0_6px_24px_rgba(0,0,0,0.5)] hover:-translate-x-1/2 hover:-translate-y-0.5 sm:max-w-[calc(100vw-24px)]">
			{navItems.map((item) => (
				<Link
					key={item.href}
					href={item.href}
					aria-label={item.label}
					aria-current={isActive(item.href) ? "page" : undefined}
					className={cn(
						"rounded-full px-4 py-2 flex items-center justify-center transition-all duration-200 ease-out shrink-0",
						{
							"bg-black dark:bg-gray-200 text-white dark:text-[#0f1115]":
								isActive(item.href),
							"bg-transparent text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white":
								!isActive(item.href),
						}
					)}
				>
					{item.label}
				</Link>
			))}
		</nav>
	);
};

export default FloatingNavbar;
