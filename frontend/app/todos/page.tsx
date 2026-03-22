"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { todosLib } from "@/lib/todos";
import { TodoForm } from "@/components/todos/TodoForm";
import { TodoList } from "@/components/todos/TodoList";
import { TodoEditDialog } from "@/components/todos/TodoEditDialog";
import { Button } from "@/components/ui/button";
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
    const todo = await todosLib.create(data, accessToken!);
    setTodos((prev) => [todo, ...prev]);
  }

  async function handleUpdate(id: string, data: UpdateTodoRequest) {
    const updated = await todosLib.update(id, data, accessToken!);
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function handleDelete(id: string) {
    await todosLib.delete(id, accessToken!);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function handleLogout() {
    clearAuth();
    router.push("/login");
  }

  if (loading)
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">My Todos</h1>
          <p className="text-muted-foreground text-sm">
            Welcome, {displayName}
          </p>
        </div>
        <Button variant="outline" onClick={handleLogout}>
          Sign out
        </Button>
      </div>
      <div className="mb-6">
        <TodoForm onSubmit={handleCreate} />
      </div>
      <TodoList
        todos={todos}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
        onEdit={setEditTodo}
      />
      <TodoEditDialog
        todo={editTodo}
        open={editTodo !== null}
        onClose={() => setEditTodo(null)}
        onSave={handleUpdate}
      />
    </div>
  );
}
