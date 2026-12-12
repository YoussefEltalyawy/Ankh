"use server";
import { getCurrentUser } from "../lib/auth-utils";
import prisma from "../lib/db";
import { toTask } from "../lib/task-mapper";
import { Task, TaskPriority } from "@/app/types";

async function addNewTask(title: string, priority?: TaskPriority): Promise<Task> {
  const user = await getCurrentUser();

  if (!title) {
    throw new Error("Title is required");
  }

  try {
    const maxPos = await prisma.task.aggregate({
      where: { userId: user.id },
      _max: { position: true },
    });

    const task = await prisma.task.create({
      data: {
        title,
        userId: user.id,
        completed: false,
        priority: priority || null,
        position: (maxPos._max.position ?? -1) + 1,
      },
    });
    return toTask(task);
  } catch (err) {
    console.error("Error creating task:", err);
    throw new Error("Failed to create task");
  }
}

export default addNewTask;
