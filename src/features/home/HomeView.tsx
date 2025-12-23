import {
	Card, 
	CardContent,
	CardFooter,
	CardHeader,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ListCheck, Sigma } from 'lucide-react';
import { Tasks } from "@/components/tasks";
import { ProgressBar } from "@/components/progress-bar";
import { ClearTasksButton } from "@/components/clear-tasks-button";
import { CreateTask } from "@/components/create-task";
import { Filters } from "@/components/filters";
import type { TaskListModel } from "@/models/TaskListModel";
import type { TaskHandlers } from "@/types/TaskHanlders";
import type { FilterType } from "@/types/FilterType";

type HomeViewProps = TaskHandlers & {
	model: TaskListModel;
    currentFilter: FilterType;
    isLoading: boolean;
}

export const HomeView = ({ 
	model,
    currentFilter,
    isLoading,
	handleCreateTask, 
	handleToggleDoneTask,
    handleEditTask,
    handleDeleteTask,
    handleFilterTasks,
    handleDeleteAllCompletedTasks,
}: HomeViewProps) => {
    const { getFilteredTasks } = model;
    const tasks = getFilteredTasks.bind(model)(currentFilter);

	return(
		<main className="flex-1 flex flex-col items-center justify-center">
            <Card className="w-lg p-4 gap-4">
                <CardHeader className="flex gap-2 p-0">
                    <CreateTask handleCreateTask={handleCreateTask} />
                </CardHeader>

                <Separator />

                <CardContent className="p-0 flex flex-col gap-4">
                    <Filters 
                        handleFilterTasks={handleFilterTasks} 
                    />
                    <Tasks
                        tasks={tasks}
						handleToggleDoneTask={handleToggleDoneTask}
                        handleEditTask={handleEditTask}
                        handleDeleteTask={handleDeleteTask}
                        isLoading={isLoading}
                    />
                </CardContent>

                <CardFooter className="p-0 flex flex-col items-start gap-4">
                    <div className="flex items-center w-full gap-2">
                        <ListCheck size={18} />
                        <p className="text-sm">
                            Tarefas concluídas ({model.totalCompletedTasks}/{model.totalTasks})
                        </p>
                        <ClearTasksButton 
                            model={model}
                            handleDeleteAllCompletedTasks={handleDeleteAllCompletedTasks}
                        />
                    </div>
                    <ProgressBar progress={model.tasksCompletedPercent} />
                    <div className="flex justify-end items-center w-full gap-2">
                        <Sigma size={18} />
                        <p className="text-sm">{model.totalTasks} tarefas no total</p>
                    </div>
                </CardFooter>
            </Card>
        </main>
	);
}
