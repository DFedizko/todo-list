import { Badge } from "@/components/ui/badge";
import type { FilterType } from "@/types/FilterType";
import type { TaskHandlers } from "@/types/TaskHanlders";
import { List, Check, X } from 'lucide-react';
import { useState } from "react";

type FilterBadgesContentProps = {
	icon?: React.ReactNode;
	text: string;
	reversed?: boolean;
	filterType: FilterType;
}

const filterBadgeContent: FilterBadgesContentProps[] = [
    {
        icon: <List />,
        text: "Todas",
		filterType: "all",
    },
    {
        icon: <X />,
        text: "Não finalizadas",
		filterType: "pending",
    },
    {
        icon: <Check />,
        text: "Concluídas",
		filterType: "completed",
    },
];

export const Filters = (
	{ handleFilterTasks }: Pick<TaskHandlers, "handleFilterTasks">
) => {
	const [selectedIndex, setSelectedIndex] = useState<number>(0);
	
	const handleSelect = (i: number, filterType: FilterType) => {
		setSelectedIndex(i);
		handleFilterTasks(filterType);
	}

	return (
		<ul className="flex gap-2">
			{filterBadgeContent.map(({ text, icon, reversed, filterType }, i) => (
				<li 
					key={`badge-${i + 1}`} 
					className={`flex ${reversed && "flex-row-reverse"} cursor-pointer`}
				>
					<Badge 
						className="rounded-sm" 
						variant={i === selectedIndex ? "default" : "outline"}
						onClick={() => handleSelect(i, filterType)}
					>
						{icon}
						{text}
					</Badge>
				</li>
			))}
		</ul>
	)
}
