import type { Task as DbTask } from "@prisma/client";
import type { Task, TaskPriority } from "@/app/types";

export function toTask(task: DbTask): Task {
  return {
    id: task.id,
    title: task.title,
    completed: task.completed,
    priority: (task.priority ?? undefined) as TaskPriority | undefined,
    position: task.position,
    createdAt: task.createdAt,
  };
}
