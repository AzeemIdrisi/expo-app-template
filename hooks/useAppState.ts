import { useEffect } from "react";
import { AppState, AppStateStatus } from "react-native";
import { useQueryClient } from "@tanstack/react-query";
import { useGlobalStore } from "../store/globalStore";
import { useAuthStore } from "../store/authStore";

/**
 * App State Management Hooks
 */

// Hook to handle app state changes and refetch queries when app becomes active
export const useAppStateRefetch = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      if (nextAppState === "active") {
        // Refetch all queries when app becomes active
        queryClient.refetchQueries();
      }
    };

    const subscription = AppState.addEventListener(
      "change",
      handleAppStateChange
    );

    return () => subscription?.remove();
  }, [queryClient]);
};

// Hook to handle network status changes
export const useNetworkStatus = () => {
  const { setNetworkStatus } = useGlobalStore();

  useEffect(() => {
    // Simple network status check - you can install @react-native-community/netinfo for more advanced features
    const checkNetworkStatus = () => {
      // For now, we'll assume online - in a real app you'd use NetInfo
      setNetworkStatus("online");
    };

    checkNetworkStatus();
  }, [setNetworkStatus]);
};

// Hook to initialize app on startup
export const useAppInitialization = () => {
  const { initializeApp } = useGlobalStore();
  const { initializeAuth } = useAuthStore();

  useEffect(() => {
    const initializeAppData = async () => {
      try {
        // Initialize global app state
        await initializeApp();

        // Initialize auth state
        await initializeAuth();
      } catch (error) {
        console.error("App initialization error:", error);
      }
    };

    initializeAppData();
  }, [initializeApp, initializeAuth]);
};
