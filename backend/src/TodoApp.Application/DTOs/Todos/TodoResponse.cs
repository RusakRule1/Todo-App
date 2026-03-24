using TodoApp.Domain.Entities;

namespace TodoApp.Application.DTOs.Todos;

public record TodoResponse(
    Guid Id,
    string Title,
    string? Description,
    bool IsCompleted,
    TodoPriority Priority,
    DateTime? DueDate,
    DateTime CreatedAt,
    DateTime? CompletedAt
);
