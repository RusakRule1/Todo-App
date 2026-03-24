"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { todoSchema, type TodoSchema } from "@/lib/validators";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TodoPriority } from "@/types/todo";
import type { Todo, UpdateTodoRequest } from "@/types/todo";

interface Props {
  todo: Todo | null;
  open: boolean;
  onClose: () => void;
  onSave: (id: string, data: UpdateTodoRequest) => Promise<void>;
}

export function TodoEditDialog({ todo, open, onClose, onSave }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<TodoSchema>({
    resolver: zodResolver(todoSchema),
  });

  useEffect(() => {
    if (todo) {
      reset({
        title: todo.title,
        description: todo.description ?? "",
        priority: todo.priority,
        dueDate: todo.dueDate ? todo.dueDate.split("T")[0] : "",
      });
    }
  }, [todo, reset]);

  async function onValid(data: TodoSchema) {
    await onSave(todo!.id, {
      title: data.title,
      description: data.description || undefined,
      priority: data.priority,
      isCompleted: todo!.isCompleted,
      dueDate: data.dueDate || undefined,
    });
    onClose();
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit todo</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onValid)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="edit-title">Title</Label>
            <Input id="edit-title" {...register("title")} />
            {errors.title && (
              <p className="text-xs text-destructive">{errors.title.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-description">Description</Label>
            <Textarea
              id="edit-description"
              rows={3}
              {...register("description")}
            />
            {errors.description && (
              <p className="text-xs text-destructive">
                {errors.description.message}
              </p>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Priority</Label>
              <Select
                defaultValue={String(todo?.priority ?? TodoPriority.Medium)}
                onValueChange={(v) =>
                  setValue("priority", Number(v) as TodoPriority)
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={String(TodoPriority.Low)}>Low</SelectItem>
                  <SelectItem value={String(TodoPriority.Medium)}>
                    Medium
                  </SelectItem>
                  <SelectItem value={String(TodoPriority.High)}>
                    High
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-dueDate">Due date</Label>
              <Input id="edit-dueDate" type="date" {...register("dueDate")} />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
