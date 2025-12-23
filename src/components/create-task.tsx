"use client";

import { Input } from "@/components/ui/input";
import { CardAction } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useState } from "react";
import type { TaskHandlers } from "@/types/TaskHanlders";

export const CreateTask = (
	{ handleCreateTask }: Pick<TaskHandlers, "handleCreateTask">
) => {
	const [taskValue, setTaskValue] = useState<string>("");

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		setTaskValue("");
		handleCreateTask(taskValue);
	}

	return (
		<form className="flex w-full">
			<Input 
				value={taskValue} 
				onChange={e => setTaskValue(e.target.value)}
				placeholder="Aprender inglês."
			/>
			<CardAction>
				<Button
					variant="ghost"
					type="submit"
					onClick={handleSubmit}
				>
					<Plus />
					Cadastrar
				</Button>
			</CardAction>
		</form>
	);
}
