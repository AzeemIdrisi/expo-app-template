import React from "react";
import { ScrollView, View, Text } from "react-native";
import { router } from "expo-router";
import { Button, ButtonText } from "../../components/ui/button";

/**
 * Demo List Screen
 * Shows all available component demos
 */

interface DemoItem {
  id: string;
  title: string;
  description: string;
  route: string;
}

const demoItems: DemoItem[] = [
  {
    id: "buttons",
    title: "Buttons",
    description: "Various button styles and states",
    route: "/demo/buttons",
  },
  {
    id: "inputs",
    title: "Input Fields",
    description: "Text inputs, forms, and validation",
    route: "/demo/inputs",
  },
  {
    id: "actionsheet",
    title: "Action Sheets",
    description: "Bottom sheets and action menus",
    route: "/demo/actionsheet",
  },
  {
    id: "alerts",
    title: "Alert Dialogs",
    description: "Confirmation dialogs and alerts",
    route: "/demo/alerts",
  },
  {
    id: "skeleton",
    title: "Skeleton Loaders",
    description: "Loading states and placeholders",
    route: "/demo/skeleton",
  },
  {
    id: "forms",
    title: "Form Controls",
    description: "Complete form examples with validation",
    route: "/demo/forms",
  },
  {
    id: "api-demo",
    title: "API Integration",
    description: "React Query with API calls",
    route: "/demo/api",
  },
  {
    id: "storage-demo",
    title: "Storage & State",
    description: "AsyncStorage and Zustand state management",
    route: "/demo/storage",
  },
];

export default function DemoListScreen() {
  const handleDemoPress = (route: string) => {
    router.push(route as any);
  };

  return (
    <ScrollView className="flex-1 bg-background-0">
      <View className="p-6">
        <View className="mb-6">
          <Text className="text-3xl font-bold text-typography-900 mb-2">
            Component Demos
          </Text>
          <Text className="text-lg text-typography-600">
            Explore all available components and features
          </Text>
        </View>

        <View>
          {demoItems.map((item) => (
            <View
              key={item.id}
              className="bg-background-50 rounded-xl p-4 border border-border-300 mb-4"
            >
              <View className="mb-3">
                <Text className="text-xl font-semibold text-typography-900 mb-1">
                  {item.title}
                </Text>
                <Text className="text-typography-600">{item.description}</Text>
              </View>

              <Button
                variant="outline"
                action="primary"
                onPress={() => handleDemoPress(item.route)}
              >
                <ButtonText>View Demo</ButtonText>
              </Button>
            </View>
          ))}
        </View>

        <View className="mt-8 p-4 bg-primary-50 rounded-xl border border-primary-200">
          <Text className="text-lg font-semibold text-primary-800 mb-2">
            💡 Pro Tips
          </Text>
          <Text className="text-primary-700">
            • All components follow Gluestack UI design system{"\n"}• Dark mode
            support is built-in{"\n"}• Components are fully customizable with
            Tailwind CSS{"\n"}• TypeScript support for better development
            experience
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
