import { QueryClient } from "@tanstack/react-query";
import { ApiError } from "../../types/api.types";

/**
 * React Query Configuration
 */

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Stale time - how long data is considered fresh (5 minutes)
      staleTime: 1000 * 60 * 5,

      // Cache time - how long unused data stays in cache (10 minutes)
      gcTime: 1000 * 60 * 10,

      // Retry failed requests up to 3 times
      retry: (failureCount, error) => {
        // Don't retry on 4xx errors (client errors)
        if (error && typeof error === "object" && "statusCode" in error) {
          const apiError = error as ApiError;
          if (apiError.statusCode >= 400 && apiError.statusCode < 500) {
            return false;
          }
        }
        return failureCount < 3;
      },

      // Retry delay with exponential backoff
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),

      // Refetch on window focus in web
      refetchOnWindowFocus: false,

      // Refetch on reconnect
      refetchOnReconnect: true,
    },
    mutations: {
      // Retry mutations once on failure
      retry: 1,

      // Retry delay for mutations
      retryDelay: 1000,
    },
  },
});

/**
 * Query Keys Factory
 * Centralized query key management for better cache invalidation
 */
export const queryKeys = {
  // Auth
  auth: {
    all: ["auth"] as const,
    profile: () => [...queryKeys.auth.all, "profile"] as const,
  },

  // Demo API
  posts: {
    all: ["posts"] as const,
    lists: () => [...queryKeys.posts.all, "list"] as const,
    list: (filters: Record<string, any>) =>
      [...queryKeys.posts.lists(), filters] as const,
    details: () => [...queryKeys.posts.all, "detail"] as const,
    detail: (id: number) => [...queryKeys.posts.details(), id] as const,
  },

  todos: {
    all: ["todos"] as const,
    lists: () => [...queryKeys.todos.all, "list"] as const,
    list: (filters: Record<string, any>) =>
      [...queryKeys.todos.lists(), filters] as const,
    details: () => [...queryKeys.todos.all, "detail"] as const,
    detail: (id: number) => [...queryKeys.todos.details(), id] as const,
  },

  comments: {
    all: ["comments"] as const,
    lists: () => [...queryKeys.comments.all, "list"] as const,
    list: (filters: Record<string, any>) =>
      [...queryKeys.comments.lists(), filters] as const,
    byPost: (postId: number) =>
      [...queryKeys.comments.lists(), { postId }] as const,
  },
} as const;

/**
 * Error Handler for React Query
 */
export const handleQueryError = (error: unknown) => {
  if (error && typeof error === "object" && "message" in error) {
    const apiError = error as ApiError;
    console.error("Query Error:", {
      message: apiError.message,
      statusCode: apiError.statusCode,
      errors: apiError.errors,
    });
    return apiError.message;
  }

  return "An unexpected error occurred";
};
