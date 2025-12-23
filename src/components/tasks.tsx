"use client";

import { cn } from "@/lib/utils";
import { EditTask } from "./edit-task";
import { DeleteTask } from "./delete-task";
import type { Task } from "@/generated/prisma/client";
import { ToggleDoneTask } from "./toggle-done-task";
import type { TaskHandlers } from "@/types/TaskHanlders";
import { TaskSkeleton } from "./task-skeleton";

type TasksProps = Pick<TaskHandlers, 
	"handleToggleDoneTask" |
	"handleEditTask" |
	"handleDeleteTask"
> & { 
	tasks: Task[],
	isLoading: boolean,
}

export const Tasks = ({ 
	tasks,
	handleToggleDoneTask,
	handleEditTask,
	handleDeleteTask,
	isLoading
}: TasksProps) => {
	if (isLoading) {
		return <TaskSkeleton tasksAmount={3} />
	}
	
	return (
		<ul>
			{tasks?.map(({ task, done, id }) => (
				<li key={id} className="task-grid border-t last:border-b">
					<div 
						className={
							cn(done ? "bg-green-300" : "bg-red-400", "w-2 h-12")
						}
					></div>
					<ToggleDoneTask
						id={id} 
						done={done} 
						handleToggleDoneTask={handleToggleDoneTask}
						task={task}
					/>
					<EditTask 
						id={id} 
						task={task}
						handleEditTask={handleEditTask}
					/>
					<DeleteTask 
						id={id}
						handleDeleteTask={handleDeleteTask}
					/>
				</li>	
			))}
		</ul>
	)
}
