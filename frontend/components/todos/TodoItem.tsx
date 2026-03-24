"use client";

import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Trash2, Pencil, Calendar } from "lucide-react";
import { TodoPriority } from "@/types/todo";
import type { Todo, UpdateTodoRequest } from "@/types/todo";

const priorityConfig: Record<
  TodoPriority,
  { label: string; className: string }
> = {
  [TodoPriority.Low]: {
    label: "Low",
    className: "bg-secondary text-secondary-foreground",
  },
  [TodoPriority.Medium]: {
    label: "Medium",
    className: "bg-accent text-accent-foreground",
  },
  [TodoPriority.High]: {
    label: "High",
    className: "bg-destructive/10 text-destructive",
  },
};

function formatDueDate(dueDate: string) {
  const due = new Date(dueDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);

  const diff = Math.ceil(
    (due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (diff < 0) return { label: "Overdue", className: "text-destructive" };
  if (diff === 0) return { label: "Due today", className: "text-orange-500" };
  if (diff === 1)
    return { label: "Due tomorrow", className: "text-yellow-500" };
  return {
    label: due.toLocaleDateString(),
    className: "text-muted-foreground",
  };
}

interface Props {
  todo: Todo;
  onUpdate: (id: string, data: UpdateTodoRequest) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onEdit: (todo: Todo) => void;
}

export function TodoItem({ todo, onUpdate, onDelete, onEdit }: Props) {
  const priority = priorityConfig[todo.priority];
  const due =
    todo.dueDate && !todo.isCompleted ? formatDueDate(todo.dueDate) : null;

  return (
    <div
      className={`group flex items-start gap-3 rounded-xl border bg-card p-4 transition-opacity ${todo.isCompleted ? "opacity-60" : ""}`}
    >
      <Checkbox
        checked={todo.isCompleted}
        onCheckedChange={(checked) =>
          onUpdate(todo.id, {
            title: todo.title,
            description: todo.description ?? undefined,
            priority: todo.priority,
            isCompleted: !!checked,
            dueDate: todo.dueDate ?? undefined,
          })
        }
        className="mt-0.5"
      />
      <div className="flex-1 min-w-0">
        <p
          className={`font-medium leading-snug ${todo.isCompleted ? "line-through text-muted-foreground" : ""}`}
        >
          {todo.title}
        </p>
        {todo.description && (
          <p className="text-sm text-muted-foreground mt-1 leading-snug">
            {todo.description}
          </p>
        )}
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <span
            className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${priority.className}`}
          >
            {priority.label}
          </span>
          {due && (
            <span
              className={`inline-flex items-center gap-1 text-xs ${due.className}`}
            >
              <Calendar className="h-3 w-3" />
              {due.label}
            </span>
          )}
        </div>
      </div>
      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onEdit(todo)}
          className="h-8 w-8 text-muted-foreground hover:text-foreground"
        >
          <Pencil className="h-3.5 w-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(todo.id)}
          className="h-8 w-8 text-muted-foreground hover:text-destructive"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}
