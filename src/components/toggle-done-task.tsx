import type { Task } from "@/generated/prisma/client";
import { cn } from "@/lib/utils";
import type { TaskHandlers } from "@/types/TaskHanlders";

type ToggleDoneProps = Pick<Task, "id" | "task"
> & Pick<TaskHandlers, "handleToggleDoneTask"
> & {
	done: boolean;
}

export const ToggleDoneTask = ({ 
	id,
	done,
	handleToggleDoneTask,
	task,
}: ToggleDoneProps) => {
	
	
	return (
		<button
			type="button"
			className="text-start"
			onClick={() => handleToggleDoneTask(id, done)}
		>
			<p className={cn(
				"pl-1 hover:text-muted-foreground cursor-pointer", done && "line-through"
			)}>
				{task}
			</p>
		</button>
	);
}