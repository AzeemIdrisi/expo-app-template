import React, { useState } from "react";
import { ScrollView, View, Text } from "react-native";
import { Button, ButtonText } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonDemo() {
  const [isLoading, setIsLoading] = useState(true);

  const toggleLoading = () => {
    setIsLoading(!isLoading);
  };

  return (
    <ScrollView className="flex-1 bg-background-0">
      <View className="p-6">
        <Text className="text-3xl font-bold text-typography-900 mb-2">
          Skeleton Loaders
        </Text>
        <Text className="text-lg text-typography-600 mb-6">
          Loading states and content placeholders
        </Text>

        <Button onPress={toggleLoading} className="mb-6">
          <ButtonText>{isLoading ? "Show Content" : "Show Loading"}</ButtonText>
        </Button>

        <View className="space-y-6">
          {/* Profile Card Skeleton */}
          <View className="p-4 bg-background-50 rounded-xl border border-border-200">
            <Text className="text-lg font-semibold text-typography-900 mb-4">
              Profile Card
            </Text>

            {isLoading ? (
              <View className="flex-row items-center space-x-4">
                <Skeleton className="w-16 h-16 rounded-full" />
                <View className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                  <Skeleton className="h-3 w-2/3" />
                </View>
              </View>
            ) : (
              <View className="flex-row items-center space-x-4">
                <View className="w-16 h-16 rounded-full bg-primary-500 items-center justify-center">
                  <Text className="text-white font-bold text-xl">JD</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-lg font-semibold text-typography-900">
                    John Doe
                  </Text>
                  <Text className="text-typography-600">Software Engineer</Text>
                  <Text className="text-typography-500">San Francisco, CA</Text>
                </View>
              </View>
            )}
          </View>

          {/* Article List Skeleton */}
          <View className="p-4 bg-background-50 rounded-xl border border-border-200">
            <Text className="text-lg font-semibold text-typography-900 mb-4">
              Article List
            </Text>

            <View className="space-y-4">
              {[1, 2, 3].map((item) => (
                <View key={item}>
                  {isLoading ? (
                    <View className="space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-3 w-4/5" />
                      <Skeleton className="h-3 w-3/5" />
                    </View>
                  ) : (
                    <View>
                      <Text className="text-base font-semibold text-typography-900">
                        Article Title {item}
                      </Text>
                      <Text className="text-sm text-typography-600 mt-1">
                        This is a sample article description that shows what the
                        content would look like.
                      </Text>
                      <Text className="text-xs text-typography-500 mt-1">
                        Published 2 hours ago
                      </Text>
                    </View>
                  )}
                  {item < 3 && <View className="h-px bg-border-200 my-3" />}
                </View>
              ))}
            </View>
          </View>
        </View>

        <View className="mt-8 p-4 bg-green-50 rounded-xl border border-green-200">
          <Text className="text-lg font-semibold text-green-800 mb-2">
            🎯 Loading State Tips
          </Text>
          <Text className="text-green-700">
            • Match skeleton shapes to actual content{"\n"}• Use consistent
            animation timing{"\n"}• Show skeletons immediately, don't delay
            {"\n"}• Consider progressive loading for better UX{"\n"}• Test on
            slow networks to verify effectiveness
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
