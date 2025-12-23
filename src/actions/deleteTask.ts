"use server";

import { prisma } from "@/lib/prisma"

export const deleteTask = async (id: string) => {
	const deletedTask = await prisma.task.delete({
		where: {
			id
		}
	});

	if (!deletedTask) return;

	return deletedTask;
}
