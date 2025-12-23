"use server";

import { prisma } from "@/lib/prisma";

export const editTask = async (id: string, task: string) => {
	const editedTask = await prisma.task.update({
		where: { id },
		data: { task },
	});	

	if (!editedTask) return;

	return editedTask;
}
