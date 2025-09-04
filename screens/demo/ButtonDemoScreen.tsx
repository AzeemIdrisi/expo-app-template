import React, { useState } from "react";
import { ScrollView, View, Text, Alert } from "react-native";
import {
  Button,
  ButtonText,
  ButtonIcon,
  ButtonGroup,
  ButtonSpinner,
} from "../../components/ui/button";
import { PlusIcon, HeartIcon, DownloadIcon } from "lucide-react-native";

/**
 * Button Demo Screen
 * Showcases all button variants, sizes, and states
 */

export default function ButtonDemoScreen() {
  const [isLoading, setIsLoading] = useState(false);

  const handlePress = (buttonType: string) => {
    Alert.alert("Button Pressed", `You pressed the ${buttonType} button!`);
  };

  const handleLoadingPress = async () => {
    setIsLoading(true);
    // Simulate async operation
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert("Success", "Operation completed!");
    }, 2000);
  };

  return (
    <ScrollView className="flex-1 bg-background-0">
      <View className="p-6">
        {/* Header */}
        <View className="mb-8">
          <Text className="text-3xl font-bold text-typography-900 mb-2">
            Button Components
          </Text>
          <Text className="text-lg text-typography-600">
            Explore different button styles, sizes, and states
          </Text>
        </View>

        {/* Button Actions */}
        <View className="mb-8">
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            Button Actions
          </Text>
          <View>
            <Button
              action="primary"
              onPress={() => handlePress("Primary")}
              className="mb-3"
            >
              <ButtonText>Primary Button</ButtonText>
            </Button>

            <Button
              action="secondary"
              onPress={() => handlePress("Secondary")}
              className="mb-3"
            >
              <ButtonText>Secondary Button</ButtonText>
            </Button>

            <Button
              action="positive"
              onPress={() => handlePress("Success")}
              className="mb-3"
            >
              <ButtonText>Success Button</ButtonText>
            </Button>

            <Button action="negative" onPress={() => handlePress("Danger")}>
              <ButtonText>Danger Button</ButtonText>
            </Button>
          </View>
        </View>

        {/* Button Variants */}
        <View className="mb-8">
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            Button Variants
          </Text>
          <View>
            <Button
              variant="solid"
              action="primary"
              onPress={() => handlePress("Solid")}
              className="mb-3"
            >
              <ButtonText>Solid Button</ButtonText>
            </Button>

            <Button
              variant="outline"
              action="primary"
              onPress={() => handlePress("Outline")}
              className="mb-3"
            >
              <ButtonText>Outline Button</ButtonText>
            </Button>

            <Button
              variant="link"
              action="primary"
              onPress={() => handlePress("Link")}
            >
              <ButtonText>Link Button</ButtonText>
            </Button>
          </View>
        </View>

        {/* Button Sizes */}
        <View>
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            Button Sizes
          </Text>
          <View className="space-y-3">
            <Button size="xs" onPress={() => handlePress("Extra Small")}>
              <ButtonText>Extra Small</ButtonText>
            </Button>

            <Button size="sm" onPress={() => handlePress("Small")}>
              <ButtonText>Small</ButtonText>
            </Button>

            <Button size="md" onPress={() => handlePress("Medium")}>
              <ButtonText>Medium (Default)</ButtonText>
            </Button>

            <Button size="lg" onPress={() => handlePress("Large")}>
              <ButtonText>Large</ButtonText>
            </Button>

            <Button size="xl" onPress={() => handlePress("Extra Large")}>
              <ButtonText>Extra Large</ButtonText>
            </Button>
          </View>
        </View>

        {/* Buttons with Icons */}
        <View>
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            Buttons with Icons
          </Text>
          <View className="space-y-3">
            <Button onPress={() => handlePress("Add Item")}>
              <ButtonIcon as={PlusIcon} />
              <ButtonText>Add Item</ButtonText>
            </Button>

            <Button action="positive" onPress={() => handlePress("Like")}>
              <ButtonIcon as={HeartIcon} />
              <ButtonText>Like</ButtonText>
            </Button>

            <Button variant="outline" onPress={() => handlePress("Download")}>
              <ButtonIcon as={DownloadIcon} />
              <ButtonText>Download</ButtonText>
            </Button>
          </View>
        </View>

        {/* Button States */}
        <View>
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            Button States
          </Text>
          <View className="space-y-3">
            <Button onPress={handleLoadingPress} disabled={isLoading}>
              {isLoading && <ButtonSpinner />}
              <ButtonText>
                {isLoading ? "Loading..." : "Click to Load"}
              </ButtonText>
            </Button>

            <Button disabled onPress={() => {}}>
              <ButtonText>Disabled Button</ButtonText>
            </Button>
          </View>
        </View>

        {/* Button Group */}
        <View>
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            Button Groups
          </Text>

          <Text className="text-base text-typography-600 mb-3">
            Horizontal Group:
          </Text>
          <ButtonGroup flexDirection="row" space="sm">
            <Button variant="outline" onPress={() => handlePress("Option 1")}>
              <ButtonText>Option 1</ButtonText>
            </Button>
            <Button variant="outline" onPress={() => handlePress("Option 2")}>
              <ButtonText>Option 2</ButtonText>
            </Button>
            <Button variant="outline" onPress={() => handlePress("Option 3")}>
              <ButtonText>Option 3</ButtonText>
            </Button>
          </ButtonGroup>

          <Text className="text-base text-typography-600 mb-3 mt-6">
            Vertical Group:
          </Text>
          <ButtonGroup flexDirection="column" space="sm">
            <Button action="primary" onPress={() => handlePress("Save")}>
              <ButtonText>Save</ButtonText>
            </Button>
            <Button action="secondary" onPress={() => handlePress("Cancel")}>
              <ButtonText>Cancel</ButtonText>
            </Button>
          </ButtonGroup>
        </View>

        {/* Usage Notes */}
        <View className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-200">
          <Text className="text-lg font-semibold text-blue-800 mb-2">
            📚 Usage Notes
          </Text>
          <Text className="text-blue-700">
            • Use primary actions for main CTAs{"\n"}• Secondary buttons for
            less important actions{"\n"}• Positive for success/confirmation
            actions{"\n"}• Negative for destructive actions{"\n"}• Consider
            accessibility when choosing colors{"\n"}• Use loading states for
            async operations
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
