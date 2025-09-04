import { ApiClient } from "./client";
import {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  User,
} from "../../types/auth.types";

/**
 * Authentication API Service
 */
export const authApi = {
  // Login user
  login: (credentials: LoginRequest) =>
    ApiClient.post<AuthResponse>("/auth/login", credentials),

  // Register new user
  register: (userData: RegisterRequest) =>
    ApiClient.post<AuthResponse>("/auth/register", userData),

  // Refresh access token
  refreshToken: (refreshToken: string) =>
    ApiClient.post<{ accessToken: string }>("/auth/refresh", { refreshToken }),

  // Logout user
  logout: () => ApiClient.post<{ message: string }>("/auth/logout"),

  // Get current user profile
  getProfile: () => ApiClient.get<User>("/auth/profile"),

  // Update user profile
  updateProfile: (userData: Partial<User>) =>
    ApiClient.put<User>("/auth/profile", userData),

  // Forgot password
  forgotPassword: (email: string) =>
    ApiClient.post<{ message: string }>("/auth/forgot-password", { email }),

  // Reset password
  resetPassword: (token: string, newPassword: string) =>
    ApiClient.post<{ message: string }>("/auth/reset-password", {
      token,
      newPassword,
    }),

  // Verify email
  verifyEmail: (token: string) =>
    ApiClient.post<{ message: string }>("/auth/verify-email", { token }),

  // Resend verification email
  resendVerification: (email: string) =>
    ApiClient.post<{ message: string }>("/auth/resend-verification", { email }),
};
