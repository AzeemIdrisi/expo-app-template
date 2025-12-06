import React from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import { Button, ButtonText } from '@/components/ui/button';
import { usePosts } from '@/services/queries';
import { useAuthStore } from '@/store/authStore';
import { useGlobalStore } from '@/store/globalStore';

export default function HomeScreen() {
	const { user, isAuthenticated } = useAuthStore();
	const { settings, networkStatus } = useGlobalStore();
	const { data: posts, isLoading, error } = usePosts();

	const handleWelcomePress = () => {
		Alert.alert(
			'Welcome!',
			`Hello ${
				user?.firstName || 'User'
			}! This is your production-ready React Native template.`
		);
	};

	return (
		<ScrollView className='flex-1 bg-background-0'>
			<View className='p-6'>
				{/* Header Section */}
				<View className='mb-8'>
					<Text className='mb-2 text-4xl font-bold text-typography-900'>
						Welcome to Your App! 👋
					</Text>
					<Text className='mb-4 text-lg text-typography-600'>
						This is a production-ready React Native template with modern
						architecture
					</Text>

					<Button onPress={handleWelcomePress} className='mb-4'>
						<ButtonText>Get Started</ButtonText>
					</Button>
				</View>

				{/* Status Cards */}
				<View className='mb-8'>
					<View className='mb-4 rounded-xl border border-primary-200 bg-primary-50 p-4'>
						<Text className='mb-1 text-lg font-semibold text-primary-800'>
							Authentication Status
						</Text>
						<Text className='text-primary-700'>
							{isAuthenticated
								? `Logged in as ${user?.firstName || 'User'}`
								: 'Not authenticated'}
						</Text>
					</View>

					<View className='mb-4 rounded-xl border border-green-200 bg-green-50 p-4'>
						<Text className='mb-1 text-lg font-semibold text-green-800'>
							Network Status
						</Text>
						<Text className='text-green-700'>
							Connection:{' '}
							{networkStatus === 'online' ? '🟢 Online' : '🔴 Offline'}
						</Text>
					</View>

					<View className='rounded-xl border border-blue-200 bg-blue-50 p-4'>
						<Text className='mb-1 text-lg font-semibold text-blue-800'>
							Theme Settings
						</Text>
						<Text className='text-blue-700'>
							Current theme: {settings.theme}
						</Text>
					</View>
				</View>

				{/* API Demo Section */}
				<View className='mb-8'>
					<Text className='mb-4 text-2xl font-bold text-typography-900'>
						API Integration Demo
					</Text>

					{isLoading && (
						<View className='border-border-200 rounded-xl border bg-background-50 p-4'>
							<Text className='text-typography-600'>Loading posts...</Text>
						</View>
					)}

					{error && (
						<View className='rounded-xl border border-error-200 bg-error-50 p-4'>
							<Text className='text-error-700'>Error loading posts</Text>
						</View>
					)}

					{posts && posts.length > 0 && (
						<View>
							{posts.slice(0, 3).map((post: any) => (
								<View
									key={post.id}
									className='border-border-200 mb-3 rounded-xl border bg-background-50 p-4'
								>
									<Text className='mb-1 font-semibold text-typography-900'>
										{post.title}
									</Text>
									<Text
										className='text-sm text-typography-600'
										numberOfLines={2}
									>
										{post.body}
									</Text>
								</View>
							))}
							<Text className='mt-2 text-center text-sm text-typography-500'>
								Showing first 3 of {posts.length} posts
							</Text>
						</View>
					)}
				</View>

				{/* Features Overview */}
				<View className='mb-8'>
					<Text className='mb-4 text-2xl font-bold text-typography-900'>
						What&apos;s Included
					</Text>

					<View>
						{[
							'🎨 Gluestack UI Components',
							'🔐 MMKV Persistent Storage',
							'🏪 Zustand State Management',
							'🌐 Tanstack Query (React Query)',
							'📱 Expo Router Navigation',
							'🎯 TypeScript Support',
							'🌙 Dark Mode Support',
							'📊 Production-Ready Architecture',
						].map((feature, index) => (
							<View
								key={index}
								className='border-border-200 mb-3 rounded-lg border bg-background-50 p-3'
							>
								<Text className='text-typography-800'>{feature}</Text>
							</View>
						))}
					</View>
				</View>

				{/* Quick Actions */}
				<View>
					<Text className='mb-2 text-xl font-semibold text-typography-900'>
						Quick Actions
					</Text>

					<Button
						variant='outline'
						action='secondary'
						className='mb-3'
						onPress={() =>
							Alert.alert(
								'Demo',
								'Check out the Demo tab to see all components!'
							)
						}
					>
						<ButtonText>View Component Demos</ButtonText>
					</Button>

					<Button
						variant='outline'
						action='primary'
						onPress={() =>
							Alert.alert(
								'Profile',
								'Visit the Profile tab to see user management!'
							)
						}
					>
						<ButtonText>Manage Profile</ButtonText>
					</Button>
				</View>
			</View>
		</ScrollView>
	);
}
