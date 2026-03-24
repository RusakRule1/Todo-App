using TodoApp.Application.Common;
using TodoApp.Application.DTOs.Todos;
using TodoApp.Application.Interfaces;
using TodoApp.Domain.Entities;

namespace TodoApp.Infrastructure.Services;

public class TodoService(ITodoRepository todoRepository) : ITodoService
{
    public async Task<List<TodoResponse>> GetAllAsync(Guid userId)
    {
        var todos = await todoRepository.GetAllByUserIdAsync(userId);
        return todos.Select(MapToResponse).ToList();
    }

    public async Task<Result<TodoResponse>> GetByIdAsync(Guid id, Guid userId)
    {
        var todo = await todoRepository.GetByIdAsync(id, userId);
        return todo is null
            ? Result<TodoResponse>.Failure("Todo not found.")
            : Result<TodoResponse>.Success(MapToResponse(todo));
    }

    public async Task<Result<TodoResponse>> CreateAsync(CreateTodoRequest request, Guid userId)
    {
        var todo = new Todo
        {
            Title = request.Title,
            Description = request.Description,
            Priority = request.Priority,
            DueDate = request.DueDate.HasValue
                ? DateTime.SpecifyKind(request.DueDate.Value, DateTimeKind.Utc)
                : null,
            UserId = userId
        };

        await todoRepository.AddAsync(todo);
        await todoRepository.SaveChangesAsync();

        return Result<TodoResponse>.Success(MapToResponse(todo));
    }

    public async Task<Result<TodoResponse>> UpdateAsync(Guid id, UpdateTodoRequest request, Guid userId)
    {
        var todo = await todoRepository.GetByIdAsync(id, userId);
        if (todo is null)
            return Result<TodoResponse>.Failure("Todo not found.");

        todo.Title = request.Title;
        todo.Description = request.Description;
        todo.Priority = request.Priority;
        todo.DueDate = request.DueDate.HasValue
            ? DateTime.SpecifyKind(request.DueDate.Value, DateTimeKind.Utc)
            : null;
        todo.IsCompleted = request.IsCompleted;
        todo.CompletedAt = request.IsCompleted ? DateTime.UtcNow : null;

        todoRepository.Update(todo);
        await todoRepository.SaveChangesAsync();

        return Result<TodoResponse>.Success(MapToResponse(todo));
    }

    public async Task<Result<bool>> DeleteAsync(Guid id, Guid userId)
    {
        var todo = await todoRepository.GetByIdAsync(id, userId);
        if (todo is null)
            return Result<bool>.Failure("Todo not found.");

        todoRepository.Delete(todo);
        await todoRepository.SaveChangesAsync();

        return Result<bool>.Success(true);
    }

    private static TodoResponse MapToResponse(Todo todo) => new(
        todo.Id,
        todo.Title,
        todo.Description,
        todo.IsCompleted,
        todo.Priority,
        todo.DueDate,
        todo.CreatedAt,
        todo.CompletedAt
    );
}
