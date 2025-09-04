import React, { useState, useEffect } from "react";
import { ScrollView, View, Text, Alert } from "react-native";
import { Button, ButtonText } from "@/components/ui/button";
import { Input, InputField } from "@/components/ui/input";
import { StorageService } from "@/services/storage/asyncStorage";
import { useAuthStore } from "@/store/authStore";
import { useGlobalStore } from "@/store/globalStore";

export default function StorageDemo() {
  const [testKey, setTestKey] = useState("");
  const [testValue, setTestValue] = useState("");
  const [storedValue, setStoredValue] = useState("");

  const { user, isAuthenticated } = useAuthStore();
  const { settings, setTheme } = useGlobalStore();

  const handleStoreValue = async () => {
    if (!testKey.trim() || !testValue.trim()) {
      Alert.alert("Error", "Please enter both key and value");
      return;
    }

    try {
      await StorageService.set(testKey, testValue);
      Alert.alert("Success", "Value stored successfully!");
      setTestKey("");
      setTestValue("");
    } catch (error) {
      Alert.alert("Error", "Failed to store value");
    }
  };

  const handleRetrieveValue = async () => {
    if (!testKey.trim()) {
      Alert.alert("Error", "Please enter a key to retrieve");
      return;
    }

    try {
      const value = await StorageService.get(testKey);
      if (value !== null) {
        setStoredValue(JSON.stringify(value, null, 2));
        Alert.alert("Success", "Value retrieved successfully!");
      } else {
        setStoredValue("");
        Alert.alert("Not Found", "No value found for this key");
      }
    } catch (error) {
      Alert.alert("Error", "Failed to retrieve value");
    }
  };

  const handleClearStorage = async () => {
    Alert.alert(
      "Confirm Clear",
      "This will clear ALL stored data. Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear All",
          style: "destructive",
          onPress: async () => {
            try {
              await StorageService.clear();
              setStoredValue("");
              Alert.alert("Success", "All storage cleared!");
            } catch (error) {
              Alert.alert("Error", "Failed to clear storage");
            }
          },
        },
      ]
    );
  };

  const toggleTheme = () => {
    const newTheme = settings.theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    Alert.alert("Theme Changed", `Switched to ${newTheme} theme`);
  };

  return (
    <ScrollView className="flex-1 bg-background-0">
      <View className="p-6">
        <Text className="text-3xl font-bold text-typography-900 mb-2">
          Storage & State
        </Text>
        <Text className="text-lg text-typography-600 mb-6">
          AsyncStorage and Zustand state management
        </Text>

        {/* Storage Test Section */}
        <View className="mb-8">
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            AsyncStorage Test
          </Text>

          <View>
            <View className="mb-4">
              <Text className="text-base font-medium text-typography-700 mb-2">
                Storage Key
              </Text>
              <Input>
                <InputField
                  placeholder="Enter storage key"
                  value={testKey}
                  onChangeText={setTestKey}
                />
              </Input>
            </View>

            <View className="mb-4">
              <Text className="text-base font-medium text-typography-700 mb-2">
                Value to Store
              </Text>
              <Input>
                <InputField
                  placeholder="Enter value to store"
                  value={testValue}
                  onChangeText={setTestValue}
                />
              </Input>
            </View>

            <View className="flex-row space-x-3">
              <Button className="flex-1" onPress={handleStoreValue}>
                <ButtonText>Store Value</ButtonText>
              </Button>
              <Button
                className="flex-1"
                variant="outline"
                onPress={handleRetrieveValue}
              >
                <ButtonText>Retrieve</ButtonText>
              </Button>
            </View>

            {storedValue && (
              <View className="p-4 bg-background-50 rounded-xl border border-border-200">
                <Text className="text-base font-medium text-typography-700 mb-2">
                  Retrieved Value:
                </Text>
                <Text className="text-sm text-typography-600 font-mono">
                  {storedValue}
                </Text>
              </View>
            )}

            <Button
              action="negative"
              variant="outline"
              onPress={handleClearStorage}
            >
              <ButtonText>Clear All Storage</ButtonText>
            </Button>
          </View>
        </View>

        {/* State Management Section */}
        <View className="mb-8">
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            Zustand State Management
          </Text>

          <View>
            {/* Auth State */}
            <View className="p-4 bg-background-50 rounded-xl border border-border-200 mb-4">
              <Text className="text-lg font-medium text-typography-800 mb-2">
                Authentication State
              </Text>
              <Text className="text-typography-600">
                Status:{" "}
                {isAuthenticated ? "Authenticated" : "Not Authenticated"}
              </Text>
              {user && (
                <Text className="text-typography-600">
                  User: {user.firstName} {user.lastName}
                </Text>
              )}
            </View>

            {/* App Settings State */}
            <View className="p-4 bg-background-50 rounded-xl border border-border-200">
              <Text className="text-lg font-medium text-typography-800 mb-2">
                App Settings State
              </Text>
              <Text className="text-typography-600 mb-3">
                Current Theme: {settings.theme}
              </Text>
              <Button size="sm" onPress={toggleTheme}>
                <ButtonText>Toggle Theme</ButtonText>
              </Button>
            </View>
          </View>
        </View>

        {/* Storage Features */}
        <View className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-200">
          <Text className="text-lg font-semibold text-blue-800 mb-2">
            💾 Storage Features
          </Text>
          <Text className="text-blue-700">
            • AsyncStorage for persistent data{"\n"}• Automatic JSON
            serialization/deserialization{"\n"}• Error handling and logging
            {"\n"}• Type-safe storage operations{"\n"}• Secure token storage
            methods{"\n"}• App settings persistence
          </Text>
        </View>

        <View className="mt-4 p-4 bg-purple-50 rounded-xl border border-purple-200">
          <Text className="text-lg font-semibold text-purple-800 mb-2">
            🏪 State Management Features
          </Text>
          <Text className="text-purple-700">
            • Zustand for lightweight state management{"\n"}• Automatic storage
            persistence{"\n"}• Reactive UI updates{"\n"}• Middleware support
            (subscriptions){"\n"}• TypeScript integration{"\n"}• Separate stores
            for different domains
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
