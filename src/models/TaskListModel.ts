import type { Task } from "@/generated/prisma/client";
import type { FilterType } from "@/types/FilterType";

export class TaskListModel {
	constructor(
		private readonly taskList: Task[],
	) {}

	public get completedTasks() {
		return this.taskList.filter(task => task.done);
	}

	public get pendingTasks() {
		return this.taskList.filter(task => !task.done);
	}

	public get totalTasks() {
		return this.taskList.length;
	}

	public get totalCompletedTasks() {
		return this.completedTasks.length;
	}

	public get tasksCompletedPercent() {
		if (!this.totalTasks) return 0;
		return 100 / this.totalTasks * this.totalCompletedTasks;
	}

	public getFilteredTasks (filterType: FilterType): Task[] {
		switch (filterType) {
			case "completed":
				return this.completedTasks;
			case "pending":
				return this.pendingTasks;
			default:
				return this.taskList;
		}
	}

	public get canClearAllCompletedTasks() {
		return this.totalCompletedTasks > 0;
	}

	public get completedTasksPlural() {
		return this.totalCompletedTasks > 1;
	}
}
