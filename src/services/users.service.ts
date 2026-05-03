import { httpClient } from "@/lib/http";
import type { User } from "@/types";
import type { PaginatedResponse } from "@/types";

export interface UpdateUserPayload {
  name?: string;
  email?: string;
}

export const usersService = {
  getMe: () => httpClient.get<User>("/users/me").then((r) => r.data),

  updateMe: (payload: UpdateUserPayload) =>
    httpClient.patch<User>("/users/me", payload).then((r) => r.data),

  list: (page = 1, pageSize = 20) =>
    httpClient
      .get<PaginatedResponse<User>>(`/users?page=${page}&pageSize=${pageSize}`)
      .then((r) => r.data),

  get: (id: string) => httpClient.get<User>(`/users/${id}`).then((r) => r.data),

  update: (id: string, payload: UpdateUserPayload) =>
    httpClient.patch<User>(`/users/${id}`, payload).then((r) => r.data),

  delete: (id: string) => httpClient.delete<void>(`/users/${id}`).then((r) => r.data),
};
