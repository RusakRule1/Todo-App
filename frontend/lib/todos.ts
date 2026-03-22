import { api } from "./api";
import type { Todo } from "@/types/todo";
import type { CreateTodoRequest, UpdateTodoRequest } from "@/types/todo";

export const todosLib = {
  getAll: (token: string) => api.get<Todo[]>("/api/todos", token),

  getById: (id: string, token: string) =>
    api.get<Todo>(`/api/todos/${id}`, token),

  create: (data: CreateTodoRequest, token: string) =>
    api.post<Todo>("/api/todos", data, token),

  update: (id: string, data: UpdateTodoRequest, token: string) =>
    api.put<Todo>(`/api/todos/${id}`, data, token),

  delete: (id: string, token: string) =>
    api.delete<void>(`/api/todos/${id}`, token),
};
