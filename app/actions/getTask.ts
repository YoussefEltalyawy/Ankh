import prisma from "../lib/db";
import { toTask } from "../lib/task-mapper";
import { Task } from "@/app/types";

async function getTasks(userId: string): Promise<Task[]> {
  try {
    const tasks = await prisma.task.findMany({
      where: { userId },
      orderBy: { position: "asc" },
    });
    return tasks.map(toTask);
  } catch (err) {
    console.error("Error fetching tasks:", err);
    throw new Error("Failed to fetch tasks");
  }
}

export default getTasks;
