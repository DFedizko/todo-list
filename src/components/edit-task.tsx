"use client";

import {
    Dialog,
    DialogClose,
    DialogContent, 
    DialogDescription, 
    DialogHeader, 
    DialogTitle, 
    DialogTrigger
} from "@/components/ui/dialog";
import type { Task } from "@/generated/prisma/client";
import { SquarePen } from "lucide-react"
import { type FormEvent, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { TaskHandlers } from "@/types/TaskHanlders";

type EditTaskProps = 
	Pick<Task, "id" | "task"> & 
	Pick<TaskHandlers, "handleEditTask">;

export const EditTask = ({ task, id, handleEditTask }: EditTaskProps) => {
	const [editValue, setEditValue] = useState<string>(task);
	
	const handleSubmit = (e: FormEvent) => {
		if (task === editValue) {
			return e.preventDefault();
		};
		setEditValue("");
		handleEditTask(id, editValue);
	}

	return (
		<Dialog onOpenChange={() => setEditValue(task)}>
			<form>
				<DialogTrigger asChild>
					<SquarePen className="cursor-pointer" width={16} />
				</DialogTrigger>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Editar tarefa</DialogTitle>
						<DialogDescription>
							Altere o nome da tarefa.
						</DialogDescription>
					</DialogHeader>
					<fieldset className="flex gap-2">
						<Input
							placeholder="Editar tarefa" 
							value={editValue} 
							onChange={e => setEditValue(e.target.value)}
						/>
						<DialogClose asChild>
							<Button
								onClick={handleSubmit}
								type="submit"
							>
								Editar
							</Button>
						</DialogClose>
					</fieldset>
				</DialogContent>
			</form>
		</Dialog>
	);
}