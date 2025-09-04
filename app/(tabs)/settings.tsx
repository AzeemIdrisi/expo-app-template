import React from "react";
import { ScrollView, View, Text, Alert, Switch } from "react-native";
import { Button, ButtonText } from "@/components/ui/button";
import { useGlobalStore } from "@/store/globalStore";
import { StorageService } from "@/services/storage/asyncStorage";

export default function SettingsScreen() {
  const { settings, setTheme, setNotificationSettings } = useGlobalStore();

  const handleThemeChange = async (theme: "light" | "dark" | "system") => {
    try {
      await setTheme(theme);
      Alert.alert(
        "Theme Updated",
        `Theme changed to ${theme}. Current theme: ${settings.theme}`
      );
    } catch (error) {
      console.error("Error changing theme:", error);
      Alert.alert("Error", "Failed to change theme");
    }
  };

  const handleNotificationToggle = (
    type: keyof typeof settings.notifications
  ) => {
    const newNotifications = {
      ...settings.notifications,
      [type]: !settings.notifications[type],
    };
    setNotificationSettings(newNotifications);
  };

  const handleClearCache = () => {
    Alert.alert(
      "Clear Cache",
      "This will clear all cached data. Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: () => {
            // In a real app, you would clear React Query cache
            Alert.alert("Success", "Cache cleared successfully");
          },
        },
      ]
    );
  };

  const handleResetSettings = () => {
    Alert.alert(
      "Reset Settings",
      "This will reset all settings to default. Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => {
            setTheme("system");
            setNotificationSettings({
              push: true,
              email: true,
              sms: false,
            });
            Alert.alert("Success", "Settings reset to default");
          },
        },
      ]
    );
  };

  return (
    <ScrollView className="flex-1 bg-background-0">
      <View className="p-6">
        <Text className="text-3xl font-bold text-typography-900 mb-6">
          Settings
        </Text>

        {/* Theme Settings */}
        <View className="mb-8">
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            Appearance
          </Text>

          <View className="bg-background-50 p-4 rounded-xl border border-border-200">
            <Text className="text-lg font-medium text-typography-800 mb-2">
              Current Theme: {settings.theme}
            </Text>
            <Text className="text-sm text-typography-600 mb-3">
              Choose your preferred theme
            </Text>

            <View>
              {(["light", "dark", "system"] as const).map((theme) => (
                <Button
                  key={theme}
                  variant={settings.theme === theme ? "solid" : "outline"}
                  action={settings.theme === theme ? "primary" : "secondary"}
                  onPress={() => handleThemeChange(theme)}
                  className="justify-start mb-2"
                >
                  <ButtonText className="capitalize">{theme}</ButtonText>
                </Button>
              ))}
            </View>
          </View>
        </View>

        {/* Notification Settings */}
        <View className="mb-8">
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            Notifications
          </Text>

          <View className="bg-background-50 p-4 rounded-xl border border-border-200">
            {Object.entries(settings.notifications).map(([key, value]) => (
              <View
                key={key}
                className="flex-row justify-between items-center mb-4"
              >
                <View className="flex-1">
                  <Text className="text-lg font-medium text-typography-800 capitalize">
                    {key} Notifications
                  </Text>
                  <Text className="text-sm text-typography-600">
                    Receive {key} notifications
                  </Text>
                </View>
                <Switch
                  value={value}
                  onValueChange={() =>
                    handleNotificationToggle(
                      key as keyof typeof settings.notifications
                    )
                  }
                />
              </View>
            ))}
          </View>
        </View>

        {/* Storage & Cache */}
        <View className="mb-8">
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            Storage & Cache
          </Text>

          <View>
            <Button
              variant="outline"
              action="secondary"
              onPress={handleClearCache}
              className="mb-3"
            >
              <ButtonText>Clear Cache</ButtonText>
            </Button>

            <Button
              variant="outline"
              action="secondary"
              onPress={() => {
                const keys = StorageService.get("all_keys") || [];
                Alert.alert(
                  "Storage Info",
                  `Currently storing ${keys.length} items`
                );
              }}
            >
              <ButtonText>View Storage Info</ButtonText>
            </Button>
          </View>
        </View>

        {/* App Information */}
        <View className="mb-8">
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            App Information
          </Text>

          <View className="bg-background-50 p-4 rounded-xl border border-border-200">
            <View className="flex-row justify-between mb-3">
              <Text className="text-typography-700">Version</Text>
              <Text className="text-typography-900 font-medium">1.0.0</Text>
            </View>

            <View className="flex-row justify-between mb-3">
              <Text className="text-typography-700">Build</Text>
              <Text className="text-typography-900 font-medium">1</Text>
            </View>

            <View className="flex-row justify-between">
              <Text className="text-typography-700">Environment</Text>
              <Text className="text-typography-900 font-medium">
                Development
              </Text>
            </View>
          </View>
        </View>

        {/* Advanced Settings */}
        <View className="mb-8">
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            Advanced
          </Text>

          <View>
            <Button variant="outline" action="secondary" className="mb-3">
              <ButtonText>Export Data</ButtonText>
            </Button>

            <Button variant="outline" action="secondary" className="mb-3">
              <ButtonText>Privacy Policy</ButtonText>
            </Button>

            <Button variant="outline" action="secondary" className="mb-3">
              <ButtonText>Terms of Service</ButtonText>
            </Button>

            <Button
              variant="outline"
              action="negative"
              onPress={handleResetSettings}
            >
              <ButtonText>Reset All Settings</ButtonText>
            </Button>
          </View>
        </View>

        {/* Settings Features */}
        <View className="mt-8">
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            Settings Features
          </Text>

          <View>
            {[
              "🎨 Dynamic theme switching with system preference",
              "🔔 Granular notification controls",
              "💾 AsyncStorage persistent storage management",
              "🧹 Cache management and cleanup",
              "📊 App information and diagnostics",
              "🔧 Advanced configuration options",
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
      </View>
    </ScrollView>
  );
}
