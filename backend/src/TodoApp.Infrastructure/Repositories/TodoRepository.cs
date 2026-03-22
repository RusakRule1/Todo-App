using Microsoft.EntityFrameworkCore;
using TodoApp.Application.Interfaces;
using TodoApp.Domain.Entities;
using TodoApp.Infrastructure.Persistence;

namespace TodoApp.Infrastructure.Repositories;

public class TodoRepository(AppDbContext db) : ITodoRepository
{
    public Task<List<Todo>> GetAllByUserIdAsync(Guid userId) =>
        db.Todos.Where(t => t.UserId == userId).ToListAsync();

    public Task<Todo?> GetByIdAsync(Guid id, Guid userId) =>
        db.Todos.FirstOrDefaultAsync(t => t.Id == id && t.UserId == userId);

    public async Task AddAsync(Todo todo) => await db.Todos.AddAsync(todo);

    public void Update(Todo todo) => db.Todos.Update(todo);

    public void Delete(Todo todo) => db.Todos.Remove(todo);

    public Task SaveChangesAsync() => db.SaveChangesAsync();
}
