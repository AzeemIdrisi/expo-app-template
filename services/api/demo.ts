import axios from "axios";
import {
  Post,
  Todo,
  Comment,
  PaginationParams,
  PaginatedResponse,
} from "../../types/api.types";

/**
 * Demo API Service using JSONPlaceholder
 * This demonstrates API patterns and can be replaced with real endpoints
 */

// Using direct axios for demo API since it doesn't require auth
const demoClient = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
});

export const demoApi = {
  // Posts
  getPosts: (params?: PaginationParams) =>
    demoClient.get<Post[]>("/posts", { params }),

  getPost: (id: number) => demoClient.get<Post>(`/posts/${id}`),

  createPost: (post: Omit<Post, "id">) => demoClient.post<Post>("/posts", post),

  updatePost: (id: number, post: Partial<Post>) =>
    demoClient.put<Post>(`/posts/${id}`, post),

  deletePost: (id: number) => demoClient.delete(`/posts/${id}`),

  // Comments
  getComments: (postId?: number) =>
    demoClient.get<Comment[]>(
      postId ? `/posts/${postId}/comments` : "/comments"
    ),

  getComment: (id: number) => demoClient.get<Comment>(`/comments/${id}`),

  // Todos
  getTodos: (userId?: number) =>
    demoClient.get<Todo[]>(userId ? `/users/${userId}/todos` : "/todos"),

  getTodo: (id: number) => demoClient.get<Todo>(`/todos/${id}`),

  createTodo: (todo: Omit<Todo, "id">) => demoClient.post<Todo>("/todos", todo),

  updateTodo: (id: number, todo: Partial<Todo>) =>
    demoClient.put<Todo>(`/todos/${id}`, todo),

  deleteTodo: (id: number) => demoClient.delete(`/todos/${id}`),

  // Users (for demo purposes)
  getUsers: () => demoClient.get("/users"),

  getUser: (id: number) => demoClient.get(`/users/${id}`),
};
