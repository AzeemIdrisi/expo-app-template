import React from "react";
import { Stack } from "expo-router";

/**
 * Authentication Stack Navigator
 * Contains all auth-related screens
 */

export default function AuthStack() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        presentation: "card",
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="forgot-password" />
    </Stack>
  );
}
