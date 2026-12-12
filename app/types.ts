export type User = {
  id: string;
  email?: string | null;
  name?: string | null;
  image?: string | null;
};

export type TaskPriority = "low" | "medium" | "high";

export type Task = {
  id: string;
  title: string;
  completed: boolean;
  priority?: TaskPriority;
  position?: number;
  createdAt?: Date;
};

export type Note = {
  id: string;
  content: string;
};
