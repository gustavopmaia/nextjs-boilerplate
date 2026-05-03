import { httpClient } from "@/lib/http";
import type { AuthResponse, LoginPayload, RegisterPayload, User } from "@/types";

export const authService = {
  login: (payload: LoginPayload) =>
    httpClient.post<AuthResponse>("/auth/login", payload).then((r) => r.data),

  register: (payload: RegisterPayload) =>
    httpClient.post<AuthResponse>("/auth/register", payload).then((r) => r.data),

  logout: () => httpClient.post<void>("/auth/logout").then((r) => r.data),

  me: () => httpClient.get<User>("/auth/me").then((r) => r.data),
};
