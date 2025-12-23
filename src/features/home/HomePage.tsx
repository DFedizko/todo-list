"use client";

import type { Task } from "@/generated/prisma/client";
import { useEffect, useState } from "react";
import { getTasks } from "@/actions/getTasks";
import { TaskListModel } from "@/models/TaskListModel";
import { HomeView } from "./HomeView";
import { createTask } from "@/actions/createTask";
import { toast } from "sonner";
import { toggleDoneTask } from "@/actions/toggleDoneTask";
import { editTask } from "@/actions/editTask";
import { deleteTask } from "@/actions/deleteTask";
import type { TaskHandlers } from "@/types/TaskHanlders";
import { deleteAllCompletedTasks } from "@/actions/deleteAllCompletedTasks";
import type { FilterType } from "@/types/FilterType";

export const HomePage = () => {
    const [taskList, setTaskList] = useState<Task[]>([]);
	const [currentFilter, setCurrentFilter] = useState<FilterType>("all");
	const [isLoading, setIsLoading] = useState<boolean>(true);
	
	useEffect(() => {
		handleGetTasks();
    }, []);

	const model = new TaskListModel(taskList);

    const handleGetTasks = async () => {
        const tasks = await getTasks();
        if (!tasks) return;
        setTaskList(tasks);
		setIsLoading(false);
    }

    const handleCreateTask: TaskHandlers["handleCreateTask"] = async (task) => {
		if (!task.trim()) return;
		const id = crypto.randomUUID();
		setTaskList((prevTaskList: Task[]) => {
			return [
				...prevTaskList, 
				{ task, done: false, id }
			];
		});
		await createTask(task, id);
        toast.success("Tarefa adicionada com sucesso!");
	}

    const handleToggleDoneTask: TaskHandlers["handleToggleDoneTask"] = async (
		id, done
	) => {
		setTaskList((taskList: Task[]) => (
			taskList.map(task => {
				if (task.id === id) {
					return {
						id: task.id,
						task: task.task,
						done: !task.done,
					}
				}
				return task;
			})
		));
		await toggleDoneTask(id, !done);
	}

    const handleEditTask: TaskHandlers["handleEditTask"] = async (id, newTask) => {
		if (!newTask.trim()) return;
		setTaskList((taskList: Task[]) => {
			return taskList.map(task => {
				if (task.id === id) {
					return {
						id: task.id,
						task: newTask,
						done: task.done,
					}
				}
				return task;
			})
		});
		await editTask(id, newTask);
		toast.success("Tarefa editada com sucesso.");
	}

	const handleDeleteTask: TaskHandlers["handleDeleteTask"] = async (id) => {
		setTaskList((prevTaskList: Task[]) => 
			prevTaskList.filter(task => task.id !== id
		));
		await deleteTask(id);
		toast.success("Tarefa removida com sucesso!");
	}

	const handleFilterTasks: TaskHandlers["handleFilterTasks"] = (filterType) => {
		setCurrentFilter(filterType);
	};

	const handleDeleteAllCompletedTasks = async () => {
		setTaskList(prevTaskList => prevTaskList.filter(taskList => !taskList.done));
		await deleteAllCompletedTasks();
		toast.success("Tarefas deletadas.", {
			description: "Todas as tarefas concluídas foram deletadas com sucesso.",
		});
	}

    return (
        <HomeView
            model={model}
			currentFilter={currentFilter}
			isLoading={isLoading}
            handleCreateTask={handleCreateTask}
            handleToggleDoneTask={handleToggleDoneTask}
            handleEditTask={handleEditTask}
			handleDeleteTask={handleDeleteTask}
			handleFilterTasks={handleFilterTasks}
			handleDeleteAllCompletedTasks={handleDeleteAllCompletedTasks}
        />
    );
};
