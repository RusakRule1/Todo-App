namespace TodoApp.Application.DTOs.Auth;

public record AuthResponse(string AccessToken, string RefreshToken, string DisplayName);
