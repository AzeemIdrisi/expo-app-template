import React, { useState } from "react";
import { ScrollView, View, Text, Alert } from "react-native";
import { Button, ButtonText } from "@/components/ui/button";
import {
  usePosts,
  useCreatePost,
  useUpdatePost,
  useDeletePost,
} from "@/services/queries";

export default function ApiDemo() {
  const { data: posts, isLoading, error, refetch } = usePosts();
  const createPostMutation = useCreatePost();
  const updatePostMutation = useUpdatePost();
  const deletePostMutation = useDeletePost();

  const handleCreatePost = () => {
    createPostMutation.mutate(
      {
        title: "New Demo Post",
        body: "This is a demo post created from the app",
        userId: 1,
      },
      {
        onSuccess: () => {
          Alert.alert("Success", "Post created successfully!");
        },
        onError: (error) => {
          Alert.alert("Error", "Failed to create post");
        },
      }
    );
  };

  const handleUpdatePost = () => {
    if (posts && posts.length > 0) {
      updatePostMutation.mutate(
        {
          id: posts[0].id,
          post: {
            title: "Updated Demo Post",
            body: "This post has been updated",
          },
        },
        {
          onSuccess: () => {
            Alert.alert("Success", "Post updated successfully!");
          },
          onError: (error) => {
            Alert.alert("Error", "Failed to update post");
          },
        }
      );
    }
  };

  const handleDeletePost = () => {
    if (posts && posts.length > 0) {
      Alert.alert(
        "Confirm Delete",
        "Are you sure you want to delete this post?",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Delete",
            style: "destructive",
            onPress: () => {
              deletePostMutation.mutate(posts[0].id, {
                onSuccess: () => {
                  Alert.alert("Success", "Post deleted successfully!");
                },
                onError: (error) => {
                  Alert.alert("Error", "Failed to delete post");
                },
              });
            },
          },
        ]
      );
    }
  };

  return (
    <ScrollView className="flex-1 bg-background-0">
      <View className="p-6">
        <Text className="text-3xl font-bold text-typography-900 mb-2">
          API Integration
        </Text>
        <Text className="text-lg text-typography-600 mb-6">
          React Query with API calls demonstration
        </Text>

        {/* API Actions */}
        <View className="mb-6 space-y-3">
          <Button
            onPress={handleCreatePost}
            disabled={createPostMutation.isPending}
          >
            <ButtonText>
              {createPostMutation.isPending ? "Creating..." : "Create Post"}
            </ButtonText>
          </Button>

          <Button
            variant="outline"
            action="secondary"
            onPress={handleUpdatePost}
            disabled={updatePostMutation.isPending || !posts?.length}
          >
            <ButtonText>
              {updatePostMutation.isPending
                ? "Updating..."
                : "Update First Post"}
            </ButtonText>
          </Button>

          <Button
            action="negative"
            onPress={handleDeletePost}
            disabled={deletePostMutation.isPending || !posts?.length}
          >
            <ButtonText>
              {deletePostMutation.isPending
                ? "Deleting..."
                : "Delete First Post"}
            </ButtonText>
          </Button>

          <Button variant="outline" onPress={() => refetch()}>
            <ButtonText>Refresh Data</ButtonText>
          </Button>
        </View>

        {/* Loading State */}
        {isLoading && (
          <View className="p-4 bg-blue-50 rounded-xl border border-blue-200 mb-4">
            <Text className="text-blue-800 text-center">Loading posts...</Text>
          </View>
        )}

        {/* Error State */}
        {error && (
          <View className="p-4 bg-red-50 rounded-xl border border-red-200 mb-4">
            <Text className="text-red-800">
              Error loading posts: {error.message}
            </Text>
          </View>
        )}

        {/* Posts Data */}
        {posts && (
          <View className="mb-6">
            <Text className="text-xl font-semibold text-typography-900 mb-4">
              Posts ({posts.length})
            </Text>
            <View className="space-y-3">
              {posts.slice(0, 5).map((post) => (
                <View
                  key={post.id}
                  className="p-4 bg-background-50 rounded-xl border border-border-200"
                >
                  <Text className="font-semibold text-typography-900 mb-1">
                    {post.title}
                  </Text>
                  <Text
                    className="text-sm text-typography-600"
                    numberOfLines={2}
                  >
                    {post.body}
                  </Text>
                  <Text className="text-xs text-typography-500 mt-2">
                    Post ID: {post.id} | User ID: {post.userId}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* API Info */}
        <View className="mt-8 p-4 bg-green-50 rounded-xl border border-green-200">
          <Text className="text-lg font-semibold text-green-800 mb-2">
            🌐 API Features Demonstrated
          </Text>
          <Text className="text-green-700">
            • React Query for data fetching and caching{"\n"}• Automatic loading
            and error states{"\n"}• Optimistic updates and cache invalidation
            {"\n"}• Mutation handling with success/error callbacks{"\n"}•
            Background refetching and stale-while-revalidate{"\n"}•
            JSONPlaceholder API for demo data
          </Text>
        </View>

        <View className="mt-4 p-4 bg-yellow-50 rounded-xl border border-yellow-200">
          <Text className="text-lg font-semibold text-yellow-800 mb-2">
            ⚠️ Demo Note
          </Text>
          <Text className="text-yellow-700">
            This demo uses JSONPlaceholder, a fake REST API. Create, update, and
            delete operations are simulated and won't persist. In a real app,
            these would interact with your actual backend API.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
