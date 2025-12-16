"use client";

import {Sun} from "lucide-react";

export function ThemeToggle() {
	return (
		<button
			className="flex items-center justify-center w-8 h-8 rounded-md hover:bg-white/10 transition-colors"
			aria-label="Toggle theme"
		>
			<Sun className="w-4 h-4" />
		</button>
	);
}
