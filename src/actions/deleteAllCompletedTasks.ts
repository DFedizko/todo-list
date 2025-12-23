"use server";

import { prisma } from "@/lib/prisma";

export const deleteAllCompletedTasks = async () => {
	const pendingTasks = await prisma.task.deleteMany({
		where: { done: true }
	});

	if (!pendingTasks) return;

	return pendingTasks;
}
