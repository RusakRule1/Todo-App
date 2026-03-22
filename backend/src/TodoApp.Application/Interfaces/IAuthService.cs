using TodoApp.Application.Common;
using TodoApp.Application.DTOs.Auth;

namespace TodoApp.Application.Interfaces;

public interface IAuthService
{
    Task<Result<AuthResponse>> RegisterAsync(RegisterRequest request);
    Task<Result<AuthResponse>> LoginAsync(LoginRequest request);
    Task<Result<AuthResponse>> RefreshAsync(string refreshToken);
}
