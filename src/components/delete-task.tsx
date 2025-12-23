import { Trash } from "lucide-react"
import type { Task } from "@/generated/prisma/client";
import type { TaskHandlers } from "@/types/TaskHanlders";

type DeleteTaskProps = 
	Pick<Task, "id"> & 
	Pick<TaskHandlers, "handleDeleteTask">;

export const DeleteTask = ({ id, handleDeleteTask }: DeleteTaskProps) => {
	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		handleDeleteTask(id);
	}
	
	return (
		<button type="button" onClick={handleSubmit}>
			<Trash width={16} />
		</button>
	);
}
