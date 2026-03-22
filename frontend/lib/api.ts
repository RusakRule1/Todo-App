import { useAuthStore } from "@/store/authStore";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5134";

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

async function request<T>(
  method: HttpMethod,
  path: string,
  body?: unknown,
  token?: string,
  retry = true,
): Promise<T> {
  const headers: HeadersInit = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.status === 401 && retry) {
    const { refreshToken, setAuth, clearAuth } = useAuthStore.getState();

    if (!refreshToken) {
      clearAuth();
      return Promise.reject(new Error("Unauthorized"));
    }

    try {
      const refreshRes = await fetch(`${BASE_URL}/api/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(refreshToken),
      });

      if (!refreshRes.ok) throw new Error();

      const newAuth = await refreshRes.json();
      setAuth(newAuth);

      return request<T>(method, path, body, newAuth.accessToken, false);
    } catch {
      clearAuth();
      window.location.href = "/login";
      return Promise.reject(new Error("Session expired"));
    }
  }

  if (!res.ok) {
    const error = await res.text();
    throw new Error(error || res.statusText);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  get: <T>(path: string, token?: string) =>
    request<T>("GET", path, undefined, token),
  post: <T>(path: string, body: unknown, token?: string) =>
    request<T>("POST", path, body, token),
  put: <T>(path: string, body: unknown, token?: string) =>
    request<T>("PUT", path, body, token),
  delete: <T>(path: string, token?: string) =>
    request<T>("DELETE", path, undefined, token),
};
