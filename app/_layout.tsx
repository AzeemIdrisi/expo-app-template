import { useEffect } from 'react';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import {
	DarkTheme,
	DefaultTheme,
	ThemeProvider,
} from '@react-navigation/native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import 'react-native-reanimated';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import { useColorScheme } from '@/components/useColorScheme';
import {
	useAppInitialization,
	useAppStateRefetch,
	useNetworkStatus,
} from '@/hooks/useAppState';
import { queryClient } from '@/services/queries';
import '../global.css';

export {
	// Catch any errors thrown by the Layout component.
	ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
	// Ensure that reloading on `/modal` keeps a back button present.
	initialRouteName: '(tabs)',
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	const [loaded, error] = useFonts({
		SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
		...FontAwesome.font,
	});

	// Expo Router uses Error Boundaries to catch errors in the navigation tree.
	useEffect(() => {
		if (error) throw error;
	}, [error]);

	useEffect(() => {
		if (loaded) {
			SplashScreen.hideAsync();
		}
	}, [loaded]);

	if (!loaded) {
		return null;
	}

	return <RootLayoutNav />;
}

function RootLayoutNav() {
	const colorScheme = useColorScheme();

	return (
		<SafeAreaProvider>
			<QueryClientProvider client={queryClient}>
				<GluestackUIProvider mode={colorScheme || 'light'}>
					<ThemeProvider
						value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}
					>
						<AppInitializer>
							<Stack>
								<Stack.Screen name='(tabs)' options={{ headerShown: false }} />
							</Stack>
						</AppInitializer>
					</ThemeProvider>
				</GluestackUIProvider>
			</QueryClientProvider>
		</SafeAreaProvider>
	);
}

// App Initializer Component
function AppInitializer({ children }: { children: React.ReactNode }) {
	useAppInitialization();
	useAppStateRefetch();
	useNetworkStatus();

	return <>{children}</>;
}
