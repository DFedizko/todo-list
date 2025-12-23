"use server";

import { prisma } from "@/lib/prisma";

export const createTask = async (task: string, id?: string) => {
	const taskCreated = await prisma.task.create({
		data: { task, ...(id && { id }) }
	});

	if (!taskCreated) return;

	return taskCreated;
}
 