import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthResponse } from "@/types/auth";

function setCookie(name: string, value: string, days: number) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${value}; expires=${expires}; path=/; SameSite=Lax`;
}

function deleteCookie(name: string) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  displayName: string | null;
  isAuthenticated: boolean;
  setAuth: (auth: AuthResponse) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      displayName: null,
      isAuthenticated: false,
      setAuth: (auth) => {
        setCookie("access_token", auth.accessToken, 1);
        set({
          accessToken: auth.accessToken,
          refreshToken: auth.refreshToken,
          displayName: auth.displayName,
          isAuthenticated: true,
        });
      },
      clearAuth: () => {
        deleteCookie("access_token");
        set({
          accessToken: null,
          refreshToken: null,
          displayName: null,
          isAuthenticated: false,
        });
      },
    }),
    { name: "auth-storage" },
  ),
);
