"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export const ToggleTheme = () => {
	const { theme, setTheme } = useTheme();
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true)
	}, []);

	if (!mounted) return ( 
		<Skeleton className="absolute top-4 right-4 size-6 rounded-full" />
	);

	return (
		<button
			type="button"
			onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
			className="absolute top-4 right-4"
		>
			{theme === "dark"
				? <Sun />
				: <Moon />
			}
		</button>
	);
}
