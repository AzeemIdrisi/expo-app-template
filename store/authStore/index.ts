import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { StorageService } from "../../services/storage/asyncStorage";
import { AuthState, User } from "../../types/auth.types";

interface AuthStore extends AuthState {
  // Actions
  login: (
    user: User,
    tokens: { accessToken: string; refreshToken: string }
  ) => void;
  logout: () => void;
  setUser: (user: User) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
  initializeAuth: () => void;
}

export const useAuthStore = create<AuthStore>()(
  subscribeWithSelector((set, get) => ({
    // Initial state
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,

    // Actions
    login: async (
      user: User,
      tokens: { accessToken: string; refreshToken: string }
    ) => {
      // Store tokens securely in AsyncStorage
      await StorageService.setAuthToken(tokens.accessToken);
      await StorageService.setRefreshToken(tokens.refreshToken);
      await StorageService.setUserData(user);

      set({
        user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    },

    logout: async () => {
      // Clear all auth data from storage
      await StorageService.clearAuthData();

      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    },

    setUser: async (user: User) => {
      await StorageService.setUserData(user);
      set({ user });
    },

    setLoading: (loading: boolean) => {
      set({ isLoading: loading });
    },

    setError: (error: string | null) => {
      set({ error, isLoading: false });
    },

    clearError: () => {
      set({ error: null });
    },

    initializeAuth: async () => {
      try {
        const token = await StorageService.getAuthToken();
        const userData = await StorageService.getUserData<User>();

        if (token && userData) {
          set({
            user: userData,
            isAuthenticated: true,
            isLoading: false,
          });
        } else {
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      } catch (error) {
        console.error("Error initializing auth:", error);
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          error: "Failed to initialize authentication",
        });
      }
    },
  }))
);

// Subscribe to auth changes and handle side effects
useAuthStore.subscribe(
  (state) => state.isAuthenticated,
  (isAuthenticated, previousIsAuthenticated) => {
    if (previousIsAuthenticated && !isAuthenticated) {
      // User logged out - you can add additional cleanup here
      console.log("User logged out");
    } else if (!previousIsAuthenticated && isAuthenticated) {
      // User logged in
      console.log("User logged in");
    }
  }
);
