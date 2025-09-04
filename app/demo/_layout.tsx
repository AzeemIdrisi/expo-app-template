import React from "react";
import { Stack } from "expo-router";

export default function DemoLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#f8f9fa",
        },
        headerTintColor: "#333",
        headerTitleStyle: {
          fontWeight: "600",
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Component Demos",
          headerShown: false, // The tab navigator will handle the header
        }}
      />
      <Stack.Screen
        name="buttons"
        options={{
          title: "Button Components",
        }}
      />
      <Stack.Screen
        name="inputs"
        options={{
          title: "Input Components",
        }}
      />
      <Stack.Screen
        name="actionsheet"
        options={{
          title: "ActionSheet Components",
        }}
      />
      <Stack.Screen
        name="alerts"
        options={{
          title: "Alert Components",
        }}
      />
      <Stack.Screen
        name="skeleton"
        options={{
          title: "Skeleton Components",
        }}
      />
      <Stack.Screen
        name="forms"
        options={{
          title: "Form Components",
        }}
      />
      <Stack.Screen
        name="api"
        options={{
          title: "API Integration",
        }}
      />
      <Stack.Screen
        name="storage"
        options={{
          title: "Storage & State",
        }}
      />
    </Stack>
  );
}
