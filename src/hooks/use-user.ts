"use client";

import useSWR from "swr";
import { usersService } from "@/services/users.service";
import type { User } from "@/types";

export function useUser() {
  const { data, error, isLoading, mutate } = useSWR<User>(
    "/users/me",
    () => usersService.getMe(),
    { shouldRetryOnError: false },
  );

  return {
    user: data,
    isLoading,
    isError: !!error,
    mutate,
  };
}
