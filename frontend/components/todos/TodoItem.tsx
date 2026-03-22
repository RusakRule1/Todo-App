"use client";

import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Trash2, Pencil } from "lucide-react";
import { TodoPriority } from "@/types/todo";
import type { Todo, UpdateTodoRequest } from "@/types/todo";

const priorityLabel: Record<TodoPriority, string> = {
  [TodoPriority.Low]: "Low",
  [TodoPriority.Medium]: "Medium",
  [TodoPriority.High]: "High",
};

const priorityVariant: Record<
  TodoPriority,
  "secondary" | "outline" | "destructive"
> = {
  [TodoPriority.Low]: "secondary",
  [TodoPriority.Medium]: "outline",
  [TodoPriority.High]: "destructive",
};

interface Props {
  todo: Todo;
  onUpdate: (id: string, data: UpdateTodoRequest) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onEdit: (todo: Todo) => void;
}

export function TodoItem({ todo, onUpdate, onDelete, onEdit }: Props) {
  return (
    <div className="flex items-start gap-3 rounded-lg border p-4">
      <Checkbox
        checked={todo.isCompleted}
        onCheckedChange={(checked) =>
          onUpdate(todo.id, {
            title: todo.title,
            description: todo.description ?? undefined,
            priority: todo.priority,
            isCompleted: !!checked,
          })
        }
        className="mt-0.5"
      />
      <div className="flex-1 min-w-0">
        <p
          className={`font-medium ${todo.isCompleted ? "line-through text-muted-foreground" : ""}`}
        >
          {todo.title}
        </p>
        {todo.description && (
          <p className="text-sm text-muted-foreground mt-1">
            {todo.description}
          </p>
        )}
        <Badge variant={priorityVariant[todo.priority]} className="mt-2">
          {priorityLabel[todo.priority]}
        </Badge>
      </div>
      <div className="flex gap-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onEdit(todo)}
          className="text-muted-foreground hover:text-foreground"
        >
          <Pencil className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(todo.id)}
          className="text-muted-foreground hover:text-destructive"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
