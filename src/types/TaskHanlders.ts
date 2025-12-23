import type { FilterType } from "./FilterType";

export type TaskHandlers = {
	handleCreateTask: (task: string) => Promise<void>;
	handleToggleDoneTask: (id: string, done: boolean) => Promise<void>;
	handleEditTask: (id: string, newTask: string) => Promise<void>;
	handleDeleteTask: (id: string) => Promise<void>;
	handleFilterTasks: (filterType: FilterType) => void;
	handleDeleteAllCompletedTasks: () => Promise<void>;
}
