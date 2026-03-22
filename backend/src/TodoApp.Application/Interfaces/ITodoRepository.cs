using TodoApp.Domain.Entities;

namespace TodoApp.Application.Interfaces;

public interface ITodoRepository
{
    Task<List<Todo>> GetAllByUserIdAsync(Guid userId);
    Task<Todo?> GetByIdAsync(Guid id, Guid userId);
    Task AddAsync(Todo todo);
    void Update(Todo todo);
    void Delete(Todo todo);
    Task SaveChangesAsync();
}
