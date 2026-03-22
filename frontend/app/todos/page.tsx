"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuthStore } from "@/store/authStore";
import { todosLib } from "@/lib/todos";
import { TodoForm } from "@/components/todos/TodoForm";
import { TodoList } from "@/components/todos/TodoList";
import { TodoEditDialog } from "@/components/todos/TodoEditDialog";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import type { Todo, CreateTodoRequest, UpdateTodoRequest } from "@/types/todo";

export default function TodosPage() {
  const router = useRouter();
  const { accessToken, displayName, clearAuth, isAuthenticated } =
    useAuthStore();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [editTodo, setEditTodo] = useState<Todo | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    todosLib
      .getAll(accessToken!)
      .then(setTodos)
      .finally(() => setLoading(false));
  }, [isAuthenticated, accessToken, router]);

  async function handleCreate(data: CreateTodoRequest) {
    try {
      const todo = await todosLib.create(data, accessToken!);
      setTodos((prev) => [todo, ...prev]);
      toast.success("Todo created.");
    } catch {
      toast.error("Failed to create todo.");
    }
  }

  async function handleUpdate(id: string, data: UpdateTodoRequest) {
    try {
      const updated = await todosLib.update(id, data, accessToken!);
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch {
      toast.error("Failed to update todo.");
    }
  }

  async function handleDelete(id: string) {
    try {
      await todosLib.delete(id, accessToken!);
      setTodos((prev) => prev.filter((t) => t.id !== id));
      toast.success("Todo deleted.");
    } catch {
      toast.error("Failed to delete todo.");
    }
  }

  function handleLogout() {
    clearAuth();
    router.push("/login");
  }

  if (loading)
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-muted-foreground text-sm">Loading...</div>
      </div>
    );

  const completed = todos.filter((t) => t.isCompleted).length;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold">My Todos</h1>
            <p className="text-xs text-muted-foreground">
              Welcome, {displayName}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="text-muted-foreground"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign out
          </Button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8 space-y-8">
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl border bg-card p-4">
            <p className="text-2xl font-bold">{todos.length}</p>
            <p className="text-sm text-muted-foreground">Total todos</p>
          </div>
          <div className="rounded-xl border bg-card p-4">
            <p className="text-2xl font-bold text-primary">{completed}</p>
            <p className="text-sm text-muted-foreground">Completed</p>
          </div>
        </div>

        <div className="rounded-xl border bg-card p-6">
          <h2 className="text-sm font-semibold mb-4 text-muted-foreground uppercase tracking-wide">
            New todo
          </h2>
          <TodoForm onSubmit={handleCreate} />
        </div>

        <div>
          <h2 className="text-sm font-semibold mb-4 text-muted-foreground uppercase tracking-wide">
            Tasks ({todos.length - completed} remaining)
          </h2>
          <TodoList
            todos={todos}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
            onEdit={setEditTodo}
          />
        </div>
      </main>

      <TodoEditDialog
        todo={editTodo}
        open={editTodo !== null}
        onClose={() => setEditTodo(null)}
        onSave={handleUpdate}
      />
    </div>
  );
}
