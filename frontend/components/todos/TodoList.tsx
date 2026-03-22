"use client";

import { TodoItem } from "./TodoItem";
import type { Todo, UpdateTodoRequest } from "@/types/todo";

interface Props {
  todos: Todo[];
  onUpdate: (id: string, data: UpdateTodoRequest) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onEdit: (todo: Todo) => void;
}

export function TodoList({ todos, onUpdate, onDelete, onEdit }: Props) {
  if (todos.length === 0)
    return (
      <p className="text-muted-foreground text-sm">
        No todos yet. Add one above.
      </p>
    );

  return (
    <div className="space-y-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
