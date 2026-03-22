"use client";

import { useState } from "react";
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
import type { CreateTodoRequest } from "@/types/todo";

interface Props {
  onSubmit: (data: CreateTodoRequest) => Promise<void>;
  loading: boolean;
}

export function TodoForm({ onSubmit, loading }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TodoPriority>(TodoPriority.Medium);

  async function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();
    await onSubmit({ title, description: description || undefined, priority });
    setTitle("");
    setDescription("");
    setPriority(TodoPriority.Medium);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional details..."
          rows={2}
        />
      </div>
      <div className="space-y-2">
        <Label>Priority</Label>
        <Select
          value={String(priority)}
          onValueChange={(v) => setPriority(Number(v) as TodoPriority)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={String(TodoPriority.Low)}>Low</SelectItem>
            <SelectItem value={String(TodoPriority.Medium)}>Medium</SelectItem>
            <SelectItem value={String(TodoPriority.High)}>High</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button type="submit" disabled={loading}>
        {loading ? "Adding..." : "Add todo"}
      </Button>
    </form>
  );
}
