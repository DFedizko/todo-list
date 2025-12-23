import { Trash } from "lucide-react";
import { Button } from "./ui/button";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import type { TaskHandlers } from "@/types/TaskHanlders";
import { cn } from "@/lib/utils";
import type { TaskListModel } from "@/models/TaskListModel";

type ClearTasksButtonProps = Pick<TaskHandlers, "handleDeleteAllCompletedTasks"> & {
	model: TaskListModel;
}

export const ClearTasksButton = ({ 
	handleDeleteAllCompletedTasks,
	model,
}: ClearTasksButtonProps) => {
	const handleSubmit = () => {
		handleDeleteAllCompletedTasks();
	}
	const isPlural = model.completedTasksPlural;

	return (
		<AlertDialog>
			<AlertDialogTrigger asChild>
				<Button 
					className={cn("text-sm h-7 ml-auto")} 
					variant="outline"
					disabled={!model.canClearAllCompletedTasks}
					aria-label="Deletar todas as tarefas concluídas"
				>
					<Trash />
					Limpar tarefas concluídas
				</Button>
			</AlertDialogTrigger>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>
						Tem certeza que deseja excluir
						{isPlural 
							? ` ${model.totalCompletedTasks} tarefas concluídas` 
							: " uma tarefa concluída"
						}?
					</AlertDialogTitle>
					<AlertDialogDescription>
						{isPlural
							? `${model.totalCompletedTasks} tarefas concluídas serão apagadas` 
							: "Uma tarefa concluída será apagada"
						}.
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogAction asChild>
						<button
							type="button"
							onClick={handleSubmit}
						>
							Sim
						</button>
					</AlertDialogAction>
					<AlertDialogCancel>Cancelar</AlertDialogCancel>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);	
}
