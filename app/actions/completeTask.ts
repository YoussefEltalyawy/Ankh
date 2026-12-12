"use server";
import { getCurrentUser } from "../lib/auth-utils";
import prisma from "../lib/db";

async function completeTask(taskId: string) {
  const user = await getCurrentUser();

  try {
    await prisma.task.update({
      where: { id: taskId, userId: user.id },
      data: { completed: true },
    });
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

export default completeTask;
