"use server";
import { getCurrentUser } from "../lib/auth-utils";
import prisma from "../lib/db";

async function deleteTask(taskId: string) {
  const user = await getCurrentUser();

  try {
    await prisma.task.delete({
      where: { id: taskId, userId: user.id },
    });
  } catch (err) {
    console.error("Error deleting task:", err);
    throw new Error("Failed to delete task");
  }
}

export default deleteTask;
