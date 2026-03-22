import { api } from "./api";
import type { AuthResponse } from "@/types/auth";
import type { LoginRequest } from "@/types/auth";
import type { RegisterRequest } from "@/types/auth";

export const authLib = {
  login: (data: LoginRequest) =>
    api.post<AuthResponse>("/api/auth/login", data),

  register: (data: RegisterRequest) =>
    api.post<AuthResponse>("/api/auth/register", data),

  refresh: (refreshToken: string) =>
    api.post<AuthResponse>("/api/auth/refresh", refreshToken),
};
