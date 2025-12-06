import { createMMKV } from 'react-native-mmkv';

/**
 * MMKV Storage Service
 * Provides fast, synchronous key-value storage for the app
 * Migrated from AsyncStorage to MMKV for better performance
 *
 * All operations are synchronous - no async/await needed
 * @see https://github.com/mrousavy/react-native-mmkv
 */

// Create MMKV instance
export const storage = createMMKV({
	id: 'demo-storage',
	encryptionKey: 'demo-encryption-key', // Optional: for encryption
});

// Storage keys constants
export const STORAGE_KEYS = {
	// Auth related
	ACCESS_TOKEN: 'access_token',
	REFRESH_TOKEN: 'refresh_token',
	ISSUED_AT: 'issued_at',
	EXPIRES_IN: 'expires_in',
	REFRESH_EXPIRES_IN: 'refresh_expires_in',
	TENANT_CODE: 'tenant_code',
	USER_DATA: 'user_data',
	USER_RESOURCES: 'userResources',

	// App settings
	THEME: 'theme',
	LANGUAGE: 'language',
	ONBOARDING_COMPLETED: 'onboarding_completed',
	SETTINGS: 'settings',

	// Cache
	API_CACHE: 'api_cache',
} as const;

/**
 * Storage utility functions with type safety
 * All methods are synchronous - MMKV operations are instant
 */
export class StorageService {
	// Generic methods for main storage
	static set(key: string, value: any): void {
		try {
			if (value === null || value === undefined) {
				storage.remove(key);
				return;
			}
			const jsonValue = JSON.stringify(value);
			storage.set(key, jsonValue);
		} catch (error) {
			console.error(`Error setting ${key} in storage:`, error);
		}
	}

	static get<T>(key: string): T | null {
		try {
			const jsonValue = storage.getString(key);
			return jsonValue ? JSON.parse(jsonValue) : null;
		} catch (error) {
			console.error(`Error getting ${key} from storage:`, error);
			return null;
		}
	}

	static remove(key: string): void {
		try {
			storage.remove(key);
		} catch (error) {
			console.error(`Error removing ${key} from storage:`, error);
		}
	}

	static clear(): void {
		try {
			storage.clearAll();
		} catch (error) {
			console.error('Error clearing storage:', error);
		}
	}

	// Auth-specific methods
	static setAuthToken(token: string): void {
		try {
			storage.set(STORAGE_KEYS.ACCESS_TOKEN, token);
		} catch (error) {
			console.error('Error setting auth token:', error);
		}
	}

	static getAuthToken(): string | null {
		try {
			return storage.getString(STORAGE_KEYS.ACCESS_TOKEN) ?? null;
		} catch (error) {
			console.error('Error getting auth token:', error);
			return null;
		}
	}

	static setRefreshToken(token: string): void {
		try {
			storage.set(STORAGE_KEYS.REFRESH_TOKEN, token);
		} catch (error) {
			console.error('Error setting refresh token:', error);
		}
	}

	static getRefreshToken(): string | null {
		try {
			return storage.getString(STORAGE_KEYS.REFRESH_TOKEN) ?? null;
		} catch (error) {
			console.error('Error getting refresh token:', error);
			return null;
		}
	}

	static setIssuedAt(issuedAt: number): void {
		try {
			storage.set(STORAGE_KEYS.ISSUED_AT, issuedAt);
		} catch (error) {
			console.error('Error setting issued at:', error);
		}
	}

	static getIssuedAt(): number | null {
		try {
			return storage.getNumber(STORAGE_KEYS.ISSUED_AT) ?? null;
		} catch (error) {
			console.error('Error getting issued at:', error);
			return null;
		}
	}

	static setExpiresIn(expiresIn: number): void {
		try {
			storage.set(STORAGE_KEYS.EXPIRES_IN, expiresIn);
		} catch (error) {
			console.error('Error setting expires in:', error);
		}
	}

	static getExpiresIn(): number | null {
		try {
			return storage.getNumber(STORAGE_KEYS.EXPIRES_IN) ?? null;
		} catch (error) {
			console.error('Error getting expires in:', error);
			return null;
		}
	}

	static setRefreshExpiresIn(refreshExpiresIn: number): void {
		try {
			storage.set(STORAGE_KEYS.REFRESH_EXPIRES_IN, refreshExpiresIn);
		} catch (error) {
			console.error('Error setting refresh expires in:', error);
		}
	}

	static getRefreshExpiresIn(): number | null {
		try {
			return storage.getNumber(STORAGE_KEYS.REFRESH_EXPIRES_IN) ?? null;
		} catch (error) {
			console.error('Error getting refresh expires in:', error);
			return null;
		}
	}

	static setTenantCode(tenantCode: string): void {
		try {
			storage.set(STORAGE_KEYS.TENANT_CODE, tenantCode);
		} catch (error) {
			console.error('Error setting tenant code:', error);
		}
	}

	static getTenantCode(): string | null {
		try {
			return storage.getString(STORAGE_KEYS.TENANT_CODE) ?? null;
		} catch (error) {
			console.error('Error getting tenant code:', error);
			return null;
		}
	}

	static setUserData(userData: any): void {
		try {
			const jsonValue = JSON.stringify(userData);
			storage.set(STORAGE_KEYS.USER_DATA, jsonValue);
		} catch (error) {
			console.error('Error setting user data:', error);
		}
	}

	static getUserData<T>(): T | null {
		try {
			const jsonValue = storage.getString(STORAGE_KEYS.USER_DATA);
			return jsonValue ? JSON.parse(jsonValue) : null;
		} catch (error) {
			console.error('Error getting user data from storage:', error);
			return null;
		}
	}

	static setUserResources(userResources: any): void {
		try {
			const jsonValue = JSON.stringify(userResources);
			storage.set(STORAGE_KEYS.USER_RESOURCES, jsonValue);
		} catch (error) {
			console.error('Error setting user resources:', error);
		}
	}

	static getUserResources<T>(): T | null {
		try {
			const jsonValue = storage.getString(STORAGE_KEYS.USER_RESOURCES);
			return jsonValue ? JSON.parse(jsonValue) : null;
		} catch (error) {
			console.error('Error getting user resources from storage:', error);
			return null;
		}
	}

	static clearAuthData(): void {
		try {
			const authKeys = [
				STORAGE_KEYS.ACCESS_TOKEN,
				STORAGE_KEYS.REFRESH_TOKEN,
				STORAGE_KEYS.ISSUED_AT,
				STORAGE_KEYS.EXPIRES_IN,
				STORAGE_KEYS.REFRESH_EXPIRES_IN,
				STORAGE_KEYS.USER_DATA,
				STORAGE_KEYS.USER_RESOURCES,
			];
			authKeys.forEach((key) => {
				storage.remove(key);
			});
		} catch (error) {
			console.error('Error clearing auth data:', error);
		}
	}

	// App settings methods
	static setTheme(theme: 'light' | 'dark' | 'system'): void {
		try {
			storage.set(STORAGE_KEYS.THEME, theme);
		} catch (error) {
			console.error('Error setting theme:', error);
		}
	}

	static getTheme(): 'light' | 'dark' | 'system' {
		try {
			const theme = storage.getString(STORAGE_KEYS.THEME);
			return (theme as 'light' | 'dark' | 'system') || 'system';
		} catch (error) {
			console.error('Error getting theme:', error);
			return 'system';
		}
	}

	static setOnboardingCompleted(completed: boolean): void {
		try {
			storage.set(STORAGE_KEYS.ONBOARDING_COMPLETED, completed);
		} catch (error) {
			console.error('Error setting onboarding status:', error);
		}
	}

	static isOnboardingCompleted(): boolean {
		try {
			return storage.getBoolean(STORAGE_KEYS.ONBOARDING_COMPLETED) ?? false;
		} catch (error) {
			console.error('Error getting onboarding status:', error);
			return false;
		}
	}

	// Settings methods
	static setSettings(settings: any): void {
		try {
			const jsonValue = JSON.stringify(settings);
			storage.set(STORAGE_KEYS.SETTINGS, jsonValue);
		} catch (error) {
			console.error('Error setting settings:', error);
		}
	}

	static getSettings<T>(): T | null {
		try {
			const jsonValue = storage.getString(STORAGE_KEYS.SETTINGS);
			return jsonValue ? JSON.parse(jsonValue) : null;
		} catch (error) {
			console.error('Error getting settings:', error);
			return null;
		}
	}
}
