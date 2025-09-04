import React from "react";
import { ScrollView, View, Text, Alert } from "react-native";
import { Button, ButtonText } from "@/components/ui/button";
import { Input, InputField } from "@/components/ui/input";
import { useAuthStore } from "@/store/authStore";
import { useLogin, useLogout } from "@/services/queries";

export default function ProfileScreen() {
  const { user, isAuthenticated } = useAuthStore();
  const loginMutation = useLogin();
  const logoutMutation = useLogout();

  const handleLogin = () => {
    // Demo login
    loginMutation.mutate({
      email: "demo@example.com",
      password: "password123",
    });
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => logoutMutation.mutate(),
      },
    ]);
  };

  return (
    <ScrollView className="flex-1 bg-background-0">
      <View className="p-6">
        <Text className="text-3xl font-bold text-typography-900 mb-6">
          Profile
        </Text>

        {isAuthenticated ? (
          <View>
            {/* User Info */}
            <View className="bg-background-50 p-4 rounded-xl border border-border-200 mb-6">
              <Text className="text-xl font-semibold text-typography-900 mb-4">
                User Information
              </Text>

              <View>
                <View className="mb-4">
                  <Text className="text-sm font-medium text-typography-700 mb-1">
                    First Name
                  </Text>
                  <Input>
                    <InputField
                      value={user?.firstName || "Demo"}
                      placeholder="First Name"
                      editable={false}
                    />
                  </Input>
                </View>

                <View className="mb-4">
                  <Text className="text-sm font-medium text-typography-700 mb-1">
                    Last Name
                  </Text>
                  <Input>
                    <InputField
                      value={user?.lastName || "User"}
                      placeholder="Last Name"
                      editable={false}
                    />
                  </Input>
                </View>

                <View className="mb-4">
                  <Text className="text-sm font-medium text-typography-700 mb-1">
                    Email
                  </Text>
                  <Input>
                    <InputField
                      value={user?.email || "demo@example.com"}
                      placeholder="Email"
                      editable={false}
                    />
                  </Input>
                </View>

                <View>
                  <Text className="text-sm font-medium text-typography-700 mb-1">
                    Role
                  </Text>
                  <Input>
                    <InputField
                      value={user?.role || "user"}
                      placeholder="Role"
                      editable={false}
                    />
                  </Input>
                </View>
              </View>
            </View>

            {/* Actions */}
            <View>
              <Button variant="outline" action="secondary" className="mb-3">
                <ButtonText>Edit Profile</ButtonText>
              </Button>

              <Button variant="outline" action="secondary" className="mb-3">
                <ButtonText>Change Password</ButtonText>
              </Button>

              <Button
                action="negative"
                onPress={handleLogout}
                disabled={logoutMutation.isPending}
              >
                <ButtonText>
                  {logoutMutation.isPending ? "Logging out..." : "Logout"}
                </ButtonText>
              </Button>
            </View>
          </View>
        ) : (
          <View>
            <View className="bg-background-50 p-6 rounded-xl border border-border-200 text-center mb-6">
              <Text className="text-lg font-semibold text-typography-900 mb-2 text-center">
                Not Authenticated
              </Text>
              <Text className="text-typography-600 mb-4 text-center">
                Please login to view your profile
              </Text>

              <Button onPress={handleLogin} disabled={loginMutation.isPending}>
                <ButtonText>
                  {loginMutation.isPending ? "Logging in..." : "Demo Login"}
                </ButtonText>
              </Button>
            </View>

            {/* Demo Login Info */}
            <View className="bg-blue-50 p-4 rounded-xl border border-blue-200">
              <Text className="text-lg font-semibold text-blue-800 mb-2">
                💡 Demo Mode
              </Text>
              <Text className="text-blue-700">
                This is a demo login that simulates authentication. In a real
                app, you would integrate with your authentication service.
              </Text>
            </View>
          </View>
        )}

        {/* Profile Features */}
        <View className="mt-8">
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            Profile Features
          </Text>

          <View>
            {[
              "🔐 Secure authentication with AsyncStorage",
              "👤 User profile management",
              "🔄 State synchronization with Zustand",
              "📱 Responsive design for all screen sizes",
              "🌙 Dark mode support",
              "🔧 Customizable user preferences",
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
