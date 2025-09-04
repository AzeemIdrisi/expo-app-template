/**
 * Tanstack Query Services
 * Centralized location for all query-related functionality
 */

// Query Client and Configuration
export { queryClient, queryKeys, handleQueryError } from "./client";

// Authentication Queries
export {
  useLogin,
  useRegister,
  useLogout,
  useProfile,
  useUpdateProfile,
  useForgotPassword,
  useResetPassword,
} from "./auth";

// Demo API Queries
export {
  usePosts,
  usePost,
  useCreatePost,
  useUpdatePost,
  useDeletePost,
  useComments,
  useTodos,
  useTodo,
  useCreateTodo,
  useUpdateTodo,
  useDeleteTodo,
} from "./demo";

// Re-export commonly used types for convenience
export type { QueryClient } from "@tanstack/react-query";
