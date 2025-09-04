import React from "react";
import { ScrollView, View, Text, Alert } from "react-native";
import { Button, ButtonText } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";
import { useGlobalStore } from "@/store/globalStore";
import { usePosts } from "@/services/queries";

export default function HomeScreen() {
  const { user, isAuthenticated } = useAuthStore();
  const { settings, networkStatus } = useGlobalStore();
  const { data: posts, isLoading, error } = usePosts();

  const handleWelcomePress = () => {
    Alert.alert(
      "Welcome!",
      `Hello ${
        user?.firstName || "User"
      }! This is your production-ready React Native template.`
    );
  };

  return (
    <ScrollView className="flex-1 bg-background-0">
      <View className="p-6">
        {/* Header Section */}
        <View className="mb-8">
          <Text className="text-4xl font-bold text-typography-900 mb-2">
            Welcome to Your App! 👋
          </Text>
          <Text className="text-lg text-typography-600 mb-4">
            This is a production-ready React Native template with modern
            architecture
          </Text>

          <Button onPress={handleWelcomePress} className="mb-4">
            <ButtonText>Get Started</ButtonText>
          </Button>
        </View>

        {/* Status Cards */}
        <View className="mb-8">
          <View className="bg-primary-50 p-4 rounded-xl border border-primary-200 mb-4">
            <Text className="text-lg font-semibold text-primary-800 mb-1">
              Authentication Status
            </Text>
            <Text className="text-primary-700">
              {isAuthenticated
                ? `Logged in as ${user?.firstName || "User"}`
                : "Not authenticated"}
            </Text>
          </View>

          <View className="bg-green-50 p-4 rounded-xl border border-green-200 mb-4">
            <Text className="text-lg font-semibold text-green-800 mb-1">
              Network Status
            </Text>
            <Text className="text-green-700">
              Connection:{" "}
              {networkStatus === "online" ? "🟢 Online" : "🔴 Offline"}
            </Text>
          </View>

          <View className="bg-blue-50 p-4 rounded-xl border border-blue-200">
            <Text className="text-lg font-semibold text-blue-800 mb-1">
              Theme Settings
            </Text>
            <Text className="text-blue-700">
              Current theme: {settings.theme}
            </Text>
          </View>
        </View>

        {/* API Demo Section */}
        <View className="mb-8">
          <Text className="text-2xl font-bold text-typography-900 mb-4">
            API Integration Demo
          </Text>

          {isLoading && (
            <View className="bg-background-50 p-4 rounded-xl border border-border-200">
              <Text className="text-typography-600">Loading posts...</Text>
            </View>
          )}

          {error && (
            <View className="bg-error-50 p-4 rounded-xl border border-error-200">
              <Text className="text-error-700">Error loading posts</Text>
            </View>
          )}

          {posts && posts.length > 0 && (
            <View>
              {posts.slice(0, 3).map((post: any) => (
                <View
                  key={post.id}
                  className="bg-background-50 p-4 rounded-xl border border-border-200 mb-3"
                >
                  <Text className="font-semibold text-typography-900 mb-1">
                    {post.title}
                  </Text>
                  <Text
                    className="text-typography-600 text-sm"
                    numberOfLines={2}
                  >
                    {post.body}
                  </Text>
                </View>
              ))}
              <Text className="text-sm text-typography-500 text-center mt-2">
                Showing first 3 of {posts.length} posts
              </Text>
            </View>
          )}
        </View>

        {/* Features Overview */}
        <View className="mb-8">
          <Text className="text-2xl font-bold text-typography-900 mb-4">
            What's Included
          </Text>

          <View>
            {[
              "🎨 Gluestack UI Components",
              "🔐 AsyncStorage Persistent Storage",
              "🏪 Zustand State Management",
              "🌐 Tanstack Query (React Query)",
              "📱 Expo Router Navigation",
              "🎯 TypeScript Support",
              "🌙 Dark Mode Support",
              "📊 Production-Ready Architecture",
            ].map((feature, index) => (
              <View
                key={index}
                className="bg-background-50 p-3 rounded-lg border border-border-200 mb-3"
              >
                <Text className="text-typography-800">{feature}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Actions */}
        <View>
          <Text className="text-xl font-semibold text-typography-900 mb-2">
            Quick Actions
          </Text>

          <Button
            variant="outline"
            action="secondary"
            className="mb-3"
            onPress={() =>
              Alert.alert(
                "Demo",
                "Check out the Demo tab to see all components!"
              )
            }
          >
            <ButtonText>View Component Demos</ButtonText>
          </Button>

          <Button
            variant="outline"
            action="primary"
            onPress={() =>
              Alert.alert(
                "Profile",
                "Visit the Profile tab to see user management!"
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
