"use server";

import { prisma } from "@/lib/prisma";

export const toggleDoneTask = async (id: string, done: boolean) => {
	const updatedTask = await prisma.task.update({
		where: { id },
		data: { done }
	});

	if (!updatedTask) return;

	return updatedTask;
}
