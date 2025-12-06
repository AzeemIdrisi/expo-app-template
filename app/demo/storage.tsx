import React, { useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import { Button, ButtonText } from '@/components/ui/button';
import { Input, InputField } from '@/components/ui/input';
import { StorageService } from '@/services/storage/storageService';
import { useAuthStore } from '@/store/authStore';
import { useGlobalStore } from '@/store/globalStore';

export default function StorageDemo() {
	const [testKey, setTestKey] = useState('');
	const [testValue, setTestValue] = useState('');
	const [storedValue, setStoredValue] = useState('');

	const { user, isAuthenticated } = useAuthStore();
	const { settings, setTheme } = useGlobalStore();

	const handleStoreValue = () => {
		if (!testKey.trim() || !testValue.trim()) {
			Alert.alert('Error', 'Please enter both key and value');
			return;
		}

		try {
			StorageService.set(testKey, testValue);
			Alert.alert('Success', 'Value stored successfully!');
			setTestKey('');
			setTestValue('');
		} catch (error) {
			console.error('Error storing value:', error);
			Alert.alert('Error', 'Failed to store value');
		}
	};

	const handleRetrieveValue = () => {
		if (!testKey.trim()) {
			Alert.alert('Error', 'Please enter a key to retrieve');
			return;
		}

		try {
			const value = StorageService.get(testKey);
			if (value !== null) {
				setStoredValue(JSON.stringify(value, null, 2));
				Alert.alert('Success', 'Value retrieved successfully!');
			} else {
				setStoredValue('');
				Alert.alert('Not Found', 'No value found for this key');
			}
		} catch (error) {
			console.error('Error retrieving value:', error);
			Alert.alert('Error', 'Failed to retrieve value');
		}
	};

	const handleClearStorage = () => {
		Alert.alert(
			'Confirm Clear',
			'This will clear ALL stored data. Are you sure?',
			[
				{ text: 'Cancel', style: 'cancel' },
				{
					text: 'Clear All',
					style: 'destructive',
					onPress: () => {
						try {
							StorageService.clear();
							setStoredValue('');
							Alert.alert('Success', 'All storage cleared!');
						} catch (error) {
							console.error('Error clearing storage:', error);
							Alert.alert('Error', 'Failed to clear storage');
						}
					},
				},
			]
		);
	};

	const toggleTheme = () => {
		const newTheme = settings.theme === 'light' ? 'dark' : 'light';
		setTheme(newTheme);
		Alert.alert('Theme Changed', `Switched to ${newTheme} theme`);
	};

	return (
		<ScrollView className='flex-1 bg-background-0'>
			<View className='p-6'>
				<Text className='mb-2 text-3xl font-bold text-typography-900'>
					Storage & State
				</Text>
				<Text className='mb-6 text-lg text-typography-600'>
					MMKV and Zustand state management
				</Text>

				{/* Storage Test Section */}
				<View className='mb-8'>
					<Text className='mb-4 text-xl font-semibold text-typography-900'>
						MMKV Storage Test
					</Text>

					<View>
						<View className='mb-4'>
							<Text className='mb-2 text-base font-medium text-typography-700'>
								Storage Key
							</Text>
							<Input>
								<InputField
									placeholder='Enter storage key'
									value={testKey}
									onChangeText={setTestKey}
								/>
							</Input>
						</View>

						<View className='mb-4'>
							<Text className='mb-2 text-base font-medium text-typography-700'>
								Value to Store
							</Text>
							<Input>
								<InputField
									placeholder='Enter value to store'
									value={testValue}
									onChangeText={setTestValue}
								/>
							</Input>
						</View>

						<View className='flex-row space-x-3'>
							<Button className='flex-1' onPress={handleStoreValue}>
								<ButtonText>Store Value</ButtonText>
							</Button>
							<Button
								className='flex-1'
								variant='outline'
								onPress={handleRetrieveValue}
							>
								<ButtonText>Retrieve</ButtonText>
							</Button>
						</View>

						{storedValue && (
							<View className='border-border-200 rounded-xl border bg-background-50 p-4'>
								<Text className='mb-2 text-base font-medium text-typography-700'>
									Retrieved Value:
								</Text>
								<Text className='font-mono text-sm text-typography-600'>
									{storedValue}
								</Text>
							</View>
						)}

						<Button
							action='negative'
							variant='outline'
							onPress={handleClearStorage}
						>
							<ButtonText>Clear All Storage</ButtonText>
						</Button>
					</View>
				</View>

				{/* State Management Section */}
				<View className='mb-8'>
					<Text className='mb-4 text-xl font-semibold text-typography-900'>
						Zustand State Management
					</Text>

					<View>
						{/* Auth State */}
						<View className='border-border-200 mb-4 rounded-xl border bg-background-50 p-4'>
							<Text className='mb-2 text-lg font-medium text-typography-800'>
								Authentication State
							</Text>
							<Text className='text-typography-600'>
								Status:{' '}
								{isAuthenticated ? 'Authenticated' : 'Not Authenticated'}
							</Text>
							{user && (
								<Text className='text-typography-600'>
									User: {user.firstName} {user.lastName}
								</Text>
							)}
						</View>

						{/* App Settings State */}
						<View className='border-border-200 rounded-xl border bg-background-50 p-4'>
							<Text className='mb-2 text-lg font-medium text-typography-800'>
								App Settings State
							</Text>
							<Text className='mb-3 text-typography-600'>
								Current Theme: {settings.theme}
							</Text>
							<Button size='sm' onPress={toggleTheme}>
								<ButtonText>Toggle Theme</ButtonText>
							</Button>
						</View>
					</View>
				</View>

				{/* Storage Features */}
				<View className='mt-8 rounded-xl border border-blue-200 bg-blue-50 p-4'>
					<Text className='mb-2 text-lg font-semibold text-blue-800'>
						💾 Storage Features
					</Text>
					<Text className='text-blue-700'>
						• MMKV for fast, synchronous persistent data{'\n'}• Automatic JSON
						serialization/deserialization{'\n'}• Error handling and logging
						{'\n'}• Type-safe storage operations{'\n'}• Secure token storage
						methods{'\n'}• App settings persistence
					</Text>
				</View>

				<View className='mt-4 rounded-xl border border-purple-200 bg-purple-50 p-4'>
					<Text className='mb-2 text-lg font-semibold text-purple-800'>
						🏪 State Management Features
					</Text>
					<Text className='text-purple-700'>
						• Zustand for lightweight state management{'\n'}• Automatic storage
						persistence{'\n'}• Reactive UI updates{'\n'}• Middleware support
						(subscriptions){'\n'}• TypeScript integration{'\n'}• Separate stores
						for different domains
					</Text>
				</View>
			</View>
		</ScrollView>
	);
}
