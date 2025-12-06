import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { StorageService } from '../../services/storage/storageService';
import { AppSettings, GlobalState, ThemeMode } from '../../types/app.types';

interface GlobalStore extends GlobalState {
	// Actions
	setTheme: (theme: ThemeMode) => void;
	setLanguage: (language: string) => void;
	setNotificationSettings: (
		notifications: AppSettings['notifications']
	) => void;
	setNetworkStatus: (status: 'online' | 'offline') => void;
	completeOnboarding: () => void;
	initializeApp: () => void;
}

const defaultSettings: AppSettings = {
	theme: 'system',
	language: 'en',
	notifications: {
		push: true,
		email: true,
		sms: false,
	},
};

export const useGlobalStore = create<GlobalStore>()(
	subscribeWithSelector((set, get) => ({
		// Initial state
		isOnboarding: true,
		settings: defaultSettings,
		networkStatus: 'online',

		// Actions
		setTheme: (theme: ThemeMode) => {
			const newSettings = { ...get().settings, theme };
			StorageService.set('app_settings', newSettings);
			StorageService.setTheme(theme);
			set({ settings: newSettings });
		},

		setLanguage: (language: string) => {
			const newSettings = { ...get().settings, language };
			StorageService.set('app_settings', newSettings);
			set({ settings: newSettings });
		},

		setNotificationSettings: (
			notifications: AppSettings['notifications']
		) => {
			const newSettings = { ...get().settings, notifications };
			StorageService.set('app_settings', newSettings);
			set({ settings: newSettings });
		},

		setNetworkStatus: (status: 'online' | 'offline') => {
			set({ networkStatus: status });
		},

		completeOnboarding: () => {
			StorageService.setOnboardingCompleted(true);
			set({ isOnboarding: false });
		},

		initializeApp: () => {
			try {
				// Load settings from storage
				const savedSettings =
					StorageService.get<AppSettings>('app_settings');
				const isOnboardingCompleted =
					StorageService.isOnboardingCompleted();

				set({
					settings: savedSettings || defaultSettings,
					isOnboarding: !isOnboardingCompleted,
				});
			} catch (error) {
				console.error('Error initializing app:', error);
				set({
					settings: defaultSettings,
					isOnboarding: true,
				});
			}
		},
	}))
);

// Subscribe to theme changes
useGlobalStore.subscribe(
	(state) => state.settings.theme,
	(theme) => {
		console.log('Theme changed to:', theme);
		// You can add theme change side effects here
	}
);
