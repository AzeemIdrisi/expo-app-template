import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { demoApi } from "../services/api/demo";
import { queryKeys } from "../config/queryClient";
import { Post, Todo, Comment } from "../types/api.types";

/**
 * Demo API Hooks
 * These hooks demonstrate best practices for API integration
 */

// Posts hooks
export const usePosts = (params?: any) => {
  return useQuery({
    queryKey: queryKeys.posts.list(params || {}),
    queryFn: () => demoApi.getPosts(params),
    select: (response) => response.data, // Extract data from axios response
  });
};

export const usePost = (id: number) => {
  return useQuery({
    queryKey: queryKeys.posts.detail(id),
    queryFn: () => demoApi.getPost(id),
    enabled: !!id, // Only run if id exists
    select: (response) => response.data,
  });
};

export const useCreatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (post: Omit<Post, "id">) => demoApi.createPost(post),
    onSuccess: () => {
      // Invalidate posts list to refetch
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.lists() });
    },
  });
};

export const useUpdatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, post }: { id: number; post: Partial<Post> }) =>
      demoApi.updatePost(id, post),
    onSuccess: (data, variables) => {
      // Update specific post in cache
      queryClient.setQueryData(queryKeys.posts.detail(variables.id), data);
      // Invalidate posts list
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.lists() });
    },
  });
};

export const useDeletePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => demoApi.deletePost(id),
    onSuccess: (_, deletedId) => {
      // Remove from cache
      queryClient.removeQueries({
        queryKey: queryKeys.posts.detail(deletedId),
      });
      // Invalidate posts list
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.lists() });
    },
  });
};

// Comments hooks
export const useComments = (postId?: number) => {
  return useQuery({
    queryKey: postId
      ? queryKeys.comments.byPost(postId)
      : queryKeys.comments.lists({}),
    queryFn: () => demoApi.getComments(postId),
    select: (response) => response.data,
  });
};

// Todos hooks
export const useTodos = (userId?: number) => {
  return useQuery({
    queryKey: queryKeys.todos.list(userId ? { userId } : {}),
    queryFn: () => demoApi.getTodos(userId),
    select: (response) => response.data,
  });
};

export const useTodo = (id: number) => {
  return useQuery({
    queryKey: queryKeys.todos.detail(id),
    queryFn: () => demoApi.getTodo(id),
    enabled: !!id,
    select: (response) => response.data,
  });
};

export const useCreateTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (todo: Omit<Todo, "id">) => demoApi.createTodo(todo),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.lists() });
    },
  });
};

export const useUpdateTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, todo }: { id: number; todo: Partial<Todo> }) =>
      demoApi.updateTodo(id, todo),
    onSuccess: (data, variables) => {
      queryClient.setQueryData(queryKeys.todos.detail(variables.id), data);
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.lists() });
    },
  });
};

export const useDeleteTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => demoApi.deleteTodo(id),
    onSuccess: (_, deletedId) => {
      queryClient.removeQueries({
        queryKey: queryKeys.todos.detail(deletedId),
      });
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.lists() });
    },
  });
};
