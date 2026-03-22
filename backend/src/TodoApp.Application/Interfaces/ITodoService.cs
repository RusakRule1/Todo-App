using TodoApp.Application.Common;
using TodoApp.Application.DTOs.Todos;

namespace TodoApp.Application.Interfaces;

public interface ITodoService
{
    Task<List<TodoResponse>> GetAllAsync(Guid userId);
    Task<Result<TodoResponse>> GetByIdAsync(Guid id, Guid userId);
    Task<Result<TodoResponse>> CreateAsync(CreateTodoRequest request, Guid userId);
    Task<Result<TodoResponse>> UpdateAsync(Guid id, UpdateTodoRequest request, Guid userId);
    Task<Result<bool>> DeleteAsync(Guid id, Guid userId);
}
