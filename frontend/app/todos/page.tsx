"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuthStore } from "@/store/authStore";
import { todosLib } from "@/lib/todos";
import { TodoForm } from "@/components/todos/TodoForm";
import { TodoList } from "@/components/todos/TodoList";
import { TodoEditDialog } from "@/components/todos/TodoEditDialog";
import { TodoSkeleton } from "@/components/todos/TodoSkeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { LogOut, Search } from "lucide-react";
import { TodoPriority } from "@/types/todo";
import type { Todo, CreateTodoRequest, UpdateTodoRequest } from "@/types/todo";

type StatusFilter = "all" | "active" | "completed";
type PriorityFilter = "all" | TodoPriority;

export default function TodosPage() {
  const router = useRouter();
  const { accessToken, displayName, clearAuth, isAuthenticated } =
    useAuthStore();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [editTodo, setEditTodo] = useState<Todo | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("all");
  const [search, setSearch] = useState("");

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

  const filtered = todos
    .filter((t) => {
      if (statusFilter === "active") return !t.isCompleted;
      if (statusFilter === "completed") return t.isCompleted;
      return true;
    })
    .filter((t) => {
      if (priorityFilter === "all") return true;
      return t.priority === priorityFilter;
    })
    .filter((t) => {
      if (!search) return true;
      return (
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.description?.toLowerCase().includes(search.toLowerCase())
      );
    });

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
      <div className="min-h-screen bg-background">
        <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="max-w-2xl mx-auto px-4 py-4">
            <h1 className="text-lg font-semibold">My Todos</h1>
          </div>
        </header>
        <main className="max-w-2xl mx-auto px-4 py-8 space-y-8">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border bg-card p-4 space-y-2">
              <Skeleton className="h-8 w-12" />
              <Skeleton className="h-4 w-20" />
            </div>
            <div className="rounded-xl border bg-card p-4 space-y-2">
              <Skeleton className="h-8 w-12" />
              <Skeleton className="h-4 w-20" />
            </div>
          </div>
          <TodoSkeleton />
        </main>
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
          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Tasks ({todos.length - completed} remaining)
              </h2>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search todos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <div className="flex rounded-lg border overflow-hidden">
                {(["all", "active", "completed"] as StatusFilter[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    className={`px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                      statusFilter === s
                        ? "bg-primary text-primary-foreground"
                        : "bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <div className="flex rounded-lg border overflow-hidden">
                {(
                  [
                    { value: "all", label: "All" },
                    { value: TodoPriority.Low, label: "Low" },
                    { value: TodoPriority.Medium, label: "Medium" },
                    { value: TodoPriority.High, label: "High" },
                  ] as { value: PriorityFilter; label: string }[]
                ).map((p) => (
                  <button
                    key={p.label}
                    onClick={() => setPriorityFilter(p.value)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                      priorityFilter === p.value
                        ? "bg-primary text-primary-foreground"
                        : "bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <TodoList
            todos={filtered}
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
