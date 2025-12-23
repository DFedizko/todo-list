import { Skeleton } from "@/components/ui/skeleton";

export const TaskSkeleton = ({ tasksAmount = 1 }: { tasksAmount?: number}) => {
	return (
		<ul>
			{Array.from({ length: tasksAmount }).map((_, i) => (
				<li 
					key={`skeleton-${i + 1}`} 
					className="task-grid border-t last:border-b"
				>
					<Skeleton className="w-2 h-12 rounded-none" />
					<Skeleton className="h-4" />
					<Skeleton className="size-4 rounded-xs" />
					<Skeleton className="size-4 rounded-xs" />
				</li>
			))}
		</ul>
	);
}
