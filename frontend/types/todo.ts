export enum TodoPriority {
  Low = 0,
  Medium = 1,
  High = 2,
}

export interface Todo {
  id: string;
  title: string;
  description: string | null;
  isCompleted: boolean;
  priority: TodoPriority;
  createdAt: string;
  completedAt: string | null;
}

export interface CreateTodoRequest {
  title: string;
  description?: string;
  priority: TodoPriority;
}

export interface UpdateTodoRequest {
  title: string;
  description?: string;
  priority: TodoPriority;
  isCompleted: boolean;
}
