"use server";
import { getCurrentUser } from "../lib/auth-utils";
import prisma from "../lib/db";

async function unCompleteTask(taskId: string) {
  const user = await getCurrentUser();

  try {
    await prisma.task.update({
      where: { id: taskId, userId: user.id },
      data: { completed: false },
    });
    return false;
  } catch (error) {
    console.error(error);
    return true;
  }
}

export default unCompleteTask;
