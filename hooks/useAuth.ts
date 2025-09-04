import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authApi } from "../services/api/auth";
import { useAuthStore } from "../store/authStore";
import { queryKeys } from "../config/queryClient";
import { LoginRequest, RegisterRequest } from "../types/auth.types";

/**
 * Authentication Hooks
 */

// Login hook
export const useLogin = () => {
  const { login: loginStore, setError, setLoading } = useAuthStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (credentials: LoginRequest) => authApi.login(credentials),
    onMutate: () => {
      setLoading(true);
      setError(null);
    },
    onSuccess: (data) => {
      loginStore(data.data.user, data.data.tokens);
      // Prefetch user profile
      queryClient.prefetchQuery({
        queryKey: queryKeys.auth.profile(),
        queryFn: () => authApi.getProfile(),
      });
    },
    onError: (error: any) => {
      setError(error.message || "Login failed");
    },
  });
};

// Register hook
export const useRegister = () => {
  const { login: loginStore, setError, setLoading } = useAuthStore();

  return useMutation({
    mutationFn: (userData: RegisterRequest) => authApi.register(userData),
    onMutate: () => {
      setLoading(true);
      setError(null);
    },
    onSuccess: (data) => {
      loginStore(data.data.user, data.data.tokens);
    },
    onError: (error: any) => {
      setError(error.message || "Registration failed");
    },
  });
};

// Logout hook
export const useLogout = () => {
  const { logout: logoutStore } = useAuthStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      logoutStore();
      // Clear all cached queries
      queryClient.clear();
    },
    onError: (error: any) => {
      // Even if logout API fails, clear local state
      logoutStore();
      queryClient.clear();
      console.error("Logout error:", error);
    },
  });
};

// Get user profile hook
export const useProfile = () => {
  const { isAuthenticated } = useAuthStore();

  return useQuery({
    queryKey: queryKeys.auth.profile(),
    queryFn: () => authApi.getProfile(),
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
};

// Update profile hook
export const useUpdateProfile = () => {
  const { setUser } = useAuthStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userData: any) => authApi.updateProfile(userData),
    onSuccess: (data) => {
      setUser(data.data);
      // Update cached profile data
      queryClient.setQueryData(queryKeys.auth.profile(), data);
    },
  });
};

// Forgot password hook
export const useForgotPassword = () => {
  return useMutation({
    mutationFn: (email: string) => authApi.forgotPassword(email),
  });
};

// Reset password hook
export const useResetPassword = () => {
  return useMutation({
    mutationFn: ({
      token,
      newPassword,
    }: {
      token: string;
      newPassword: string;
    }) => authApi.resetPassword(token, newPassword),
  });
};
