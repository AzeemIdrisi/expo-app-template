/**
 * MMKV Storage Service
 * Provides fast, synchronous key-value storage for the app.
 * Uses MMKV when native module is available (dev client / production build),
 * falls back to AsyncStorage + in-memory cache when not (e.g. Expo Go).
 *
 * Call StorageService.initializeAsync() at app startup before using storage.
 * @see https://github.com/mrousavy/react-native-mmkv
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

const FALLBACK_STORAGE_KEY = '@mmkv_fallback_demo_storage';

// ExecutionEnvironment.StoreClient = running inside Expo Go (no custom native modules)
const isExpoGo =
	typeof Constants.executionEnvironment !== 'undefined' &&
	Constants.executionEnvironment === 'storeClient';

type MMKVInstance = {
	set: (key: string, value: string) => void;
	getString: (key: string) => string | undefined;
	getNumber: (key: string) => number | undefined;
	getBoolean: (key: string) => boolean | undefined;
	remove: (key: string) => void;
	clearAll: () => void;
};

let _mmkv: MMKVInstance | null = null;
let _useFallback = false;
let _initAttempted = false;
let _memoryCache: Record<string, unknown> = {};
let _fallbackInitPromise: Promise<void> | null = null;

function getStorage(): MMKVInstance | null {
	if (_initAttempted) {
		return _mmkv;
	}
	_initAttempted = true;

	// Never load react-native-mmkv in Expo Go — NitroModules native module is not available there
	if (isExpoGo) {
		_useFallback = true;
		return null;
	}

	try {
		const { createMMKV } = require('react-native-mmkv');
		_mmkv = createMMKV({
			id: 'demo-storage',
			encryptionKey: 'demo-encryption-key',
		});
		return _mmkv;
	} catch (_e) {
		_useFallback = true;
		return null;
	}
}

function persistFallback(): void {
	if (!_useFallback) return;
	AsyncStorage.setItem(FALLBACK_STORAGE_KEY, JSON.stringify(_memoryCache)).catch(
		(err) => console.error('Error persisting fallback storage:', err)
	);
}

/** Call at app startup before reading/writing storage. Required when using AsyncStorage fallback. */
export async function initializeAsync(): Promise<void> {
	getStorage();
	if (!_useFallback) return;
	if (_fallbackInitPromise) return _fallbackInitPromise;
	_fallbackInitPromise = (async () => {
		try {
			const raw = await AsyncStorage.getItem(FALLBACK_STORAGE_KEY);
			if (raw) _memoryCache = JSON.parse(raw) as Record<string, unknown>;
		} catch (e) {
			console.warn('Could not load fallback storage:', e);
		}
	})();
	await _fallbackInitPromise;
}

// Re-export a getter for storage so existing code that imports `storage` still works
export const storage = {
	set: (key: string, value: string) => {
		const s = getStorage();
		if (s) s.set(key, value);
		else {
			_memoryCache[key] = value;
			persistFallback();
		}
	},
	getString: (key: string) => {
		const s = getStorage();
		if (s) return s.getString(key);
		const v = _memoryCache[key];
		if (v === undefined || v === null) return undefined;
		return String(v);
	},
	getNumber: (key: string) => {
		const s = getStorage();
		if (s) return s.getNumber(key);
		const v = _memoryCache[key];
		if (typeof v === 'number') return v;
		if (typeof v === 'string') {
			const n = Number(v);
			return Number.isNaN(n) ? undefined : n;
		}
		return undefined;
	},
	getBoolean: (key: string) => {
		const s = getStorage();
		if (s) return s.getBoolean(key);
		const v = _memoryCache[key];
		if (typeof v === 'boolean') return v;
		if (v === 'true') return true;
		if (v === 'false') return false;
		return undefined;
	},
	remove: (key: string) => {
		const s = getStorage();
		if (s) s.remove(key);
		else {
			delete _memoryCache[key];
			persistFallback();
		}
	},
	clearAll: () => {
		const s = getStorage();
		if (s) s.clearAll();
		else {
			_memoryCache = {};
			persistFallback();
		}
	},
};

// Storage keys constants
export const STORAGE_KEYS = {
	ACCESS_TOKEN: 'access_token',
	REFRESH_TOKEN: 'refresh_token',
	ISSUED_AT: 'issued_at',
	EXPIRES_IN: 'expires_in',
	REFRESH_EXPIRES_IN: 'refresh_expires_in',
	TENANT_CODE: 'tenant_code',
	USER_DATA: 'user_data',
	USER_RESOURCES: 'userResources',
	THEME: 'theme',
	LANGUAGE: 'language',
	ONBOARDING_COMPLETED: 'onboarding_completed',
	SETTINGS: 'settings',
	API_CACHE: 'api_cache',
} as const;

export class StorageService {
	static set(key: string, value: unknown): void {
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
			return jsonValue ? (JSON.parse(jsonValue) as T) : null;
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
			storage.set(STORAGE_KEYS.ISSUED_AT, String(issuedAt));
		} catch (error) {
			console.error('Error setting issued at:', error);
		}
	}

	static getIssuedAt(): number | null {
		try {
			const v = storage.getNumber(STORAGE_KEYS.ISSUED_AT);
			if (v !== undefined) return v;
			const s = storage.getString(STORAGE_KEYS.ISSUED_AT);
			return s != null ? Number(s) : null;
		} catch (error) {
			console.error('Error getting issued at:', error);
			return null;
		}
	}

	static setExpiresIn(expiresIn: number): void {
		try {
			storage.set(STORAGE_KEYS.EXPIRES_IN, String(expiresIn));
		} catch (error) {
			console.error('Error setting expires in:', error);
		}
	}

	static getExpiresIn(): number | null {
		try {
			const v = storage.getNumber(STORAGE_KEYS.EXPIRES_IN);
			if (v !== undefined) return v;
			const s = storage.getString(STORAGE_KEYS.EXPIRES_IN);
			return s != null ? Number(s) : null;
		} catch (error) {
			console.error('Error getting expires in:', error);
			return null;
		}
	}

	static setRefreshExpiresIn(refreshExpiresIn: number): void {
		try {
			storage.set(STORAGE_KEYS.REFRESH_EXPIRES_IN, String(refreshExpiresIn));
		} catch (error) {
			console.error('Error setting refresh expires in:', error);
		}
	}

	static getRefreshExpiresIn(): number | null {
		try {
			const v = storage.getNumber(STORAGE_KEYS.REFRESH_EXPIRES_IN);
			if (v !== undefined) return v;
			const s = storage.getString(STORAGE_KEYS.REFRESH_EXPIRES_IN);
			return s != null ? Number(s) : null;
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

	static setUserData(userData: unknown): void {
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
			return jsonValue ? (JSON.parse(jsonValue) as T) : null;
		} catch (error) {
			console.error('Error getting user data from storage:', error);
			return null;
		}
	}

	static setUserResources(userResources: unknown): void {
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
			return jsonValue ? (JSON.parse(jsonValue) as T) : null;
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
			authKeys.forEach((key) => storage.remove(key));
		} catch (error) {
			console.error('Error clearing auth data:', error);
		}
	}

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
			storage.set(STORAGE_KEYS.ONBOARDING_COMPLETED, String(completed));
		} catch (error) {
			console.error('Error setting onboarding status:', error);
		}
	}

	static isOnboardingCompleted(): boolean {
		try {
			const v = storage.getBoolean(STORAGE_KEYS.ONBOARDING_COMPLETED);
			if (v !== undefined) return v;
			const s = storage.getString(STORAGE_KEYS.ONBOARDING_COMPLETED);
			return s === 'true';
		} catch (error) {
			console.error('Error getting onboarding status:', error);
			return false;
		}
	}

	static setSettings(settings: unknown): void {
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
			return jsonValue ? (JSON.parse(jsonValue) as T) : null;
		} catch (error) {
			console.error('Error getting settings from storage:', error);
			return null;
		}
	}
}
