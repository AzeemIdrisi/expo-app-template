import { useEffect } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { useQueryClient } from '@tanstack/react-query';
import { initializeAsync } from '../services/storage/storageService';
import { useAuthStore } from '../store/authStore';
import { useGlobalStore } from '../store/globalStore';

/**
 * App State Management Hooks
 */

// Hook to handle app state changes and refetch queries when app becomes active
export const useAppStateRefetch = () => {
	const queryClient = useQueryClient();

	useEffect(() => {
		const handleAppStateChange = (nextAppState: AppStateStatus) => {
			if (nextAppState === 'active') {
				// Refetch all queries when app becomes active
				queryClient.refetchQueries();
			}
		};

		const subscription = AppState.addEventListener(
			'change',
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
			setNetworkStatus('online');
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
				// Initialize storage first (required when using AsyncStorage fallback, e.g. Expo Go)
				await initializeAsync();
				// Initialize global app state
				initializeApp();
				// Initialize auth state
				initializeAuth();
			} catch (error) {
				console.error('App initialization error:', error);
			}
		};

		initializeAppData();
	}, [initializeApp, initializeAuth]);
};
