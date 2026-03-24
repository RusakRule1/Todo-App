using TodoApp.Domain.Entities;

namespace TodoApp.Application.DTOs.Todos;

public record UpdateTodoRequest(string Title, string? Description, TodoPriority Priority, bool IsCompleted, DateTime? DueDate);

