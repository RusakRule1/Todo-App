using TodoApp.Domain.Entities;

namespace TodoApp.Application.DTOs.Todos;

public record CreateTodoRequest(string Title, string? Description, TodoPriority Priority, DateTime? DueDate);

