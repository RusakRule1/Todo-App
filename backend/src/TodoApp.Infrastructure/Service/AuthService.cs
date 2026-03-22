using TodoApp.Application.Common;
using TodoApp.Application.DTOs.Auth;
using TodoApp.Application.Interfaces;
using TodoApp.Domain.Entities;

namespace TodoApp.Infrastructure.Services;

public class AuthService(
    IUserRepository userRepository,
    IJwtService jwtService) : IAuthService
{
    public async Task<Result<AuthResponse>> RegisterAsync(RegisterRequest request)
    {
        var existing = await userRepository.GetByEmailAsync(request.Email);
        if (existing is not null)
            return Result<AuthResponse>.Failure("Email already in use.");

        var user = new User
        {
            Email = request.Email,
            DisplayName = request.DisplayName,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password)
        };

        await userRepository.AddAsync(user);
        await userRepository.SaveChangesAsync();

        return await IssueTokensAsync(user);
    }

    public async Task<Result<AuthResponse>> LoginAsync(LoginRequest request)
    {
        var user = await userRepository.GetByEmailAsync(request.Email);
        if (user is null || !BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
            return Result<AuthResponse>.Failure("Invalid credentials.");

        return await IssueTokensAsync(user);
    }

    public async Task<Result<AuthResponse>> RefreshAsync(string refreshToken)
    {
        var token = await userRepository.GetRefreshTokenAsync(refreshToken);
        if (token is null || token.ExpiresAt < DateTime.UtcNow)
            return Result<AuthResponse>.Failure("Invalid or expired refresh token.");

        await userRepository.RevokeRefreshTokenAsync(refreshToken);
        return await IssueTokensAsync(token.User);
    }

    private async Task<Result<AuthResponse>> IssueTokensAsync(User user)
    {
        var accessToken = jwtService.GenerateAccessToken(user);
        var refreshToken = jwtService.GenerateRefreshToken();

        await userRepository.AddRefreshTokenAsync(new RefreshToken
        {
            Token = refreshToken,
            UserId = user.Id,
            ExpiresAt = DateTime.UtcNow.AddDays(7)
        });

        await userRepository.SaveChangesAsync();

        return Result<AuthResponse>.Success(new AuthResponse(accessToken, refreshToken, user.DisplayName));
    }
}
