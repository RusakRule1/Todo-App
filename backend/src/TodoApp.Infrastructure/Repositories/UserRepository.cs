using Microsoft.EntityFrameworkCore;
using TodoApp.Application.Interfaces;
using TodoApp.Domain.Entities;
using TodoApp.Infrastructure.Persistence;

namespace TodoApp.Infrastructure.Repositories;

public class UserRepository(AppDbContext db) : IUserRepository
{
    public Task<User?> GetByEmailAsync(string email) =>
        db.Users.FirstOrDefaultAsync(u => u.Email == email);

    public Task<User?> GetByIdAsync(Guid id) =>
        db.Users.FirstOrDefaultAsync(u => u.Id == id);

    public async Task AddAsync(User user) => await db.Users.AddAsync(user);

    public Task<RefreshToken?> GetRefreshTokenAsync(string token) =>
        db.RefreshTokens.Include(r => r.User)
            .FirstOrDefaultAsync(r => r.Token == token && !r.IsRevoked);

    public async Task AddRefreshTokenAsync(RefreshToken token) =>
        await db.RefreshTokens.AddAsync(token);

    public async Task RevokeRefreshTokenAsync(string token)
    {
        var refreshToken = await db.RefreshTokens.FirstOrDefaultAsync(r => r.Token == token);
        if (refreshToken is not null)
            refreshToken.IsRevoked = true;
    }

    public Task SaveChangesAsync() => db.SaveChangesAsync();
}
