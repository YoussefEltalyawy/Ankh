import prisma from "../lib/db";
import { toTask } from "../lib/task-mapper";
import { Task } from "@/app/types";

async function getUnCompletedTasks(userId: string): Promise<Task[]> {
  try {
    const tasks = await prisma.task.findMany({
      where: { userId, completed: false },
    });
    return tasks.map(toTask);
  } catch (err) {
    console.error("Error fetching tasks:", err);
    throw new Error("Failed to fetch tasks");
  }
}

export default getUnCompletedTasks;
