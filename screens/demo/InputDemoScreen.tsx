import React, { useState } from "react";
import { ScrollView, View, Text, Alert } from "react-native";
import {
  Input,
  InputField,
  InputIcon,
  InputSlot,
} from "../../components/ui/input";
import { Button, ButtonText } from "../../components/ui/button";
import {
  EyeIcon,
  EyeOffIcon,
  SearchIcon,
  UserIcon,
  MailIcon,
} from "lucide-react-native";

/**
 * Input Demo Screen
 * Showcases all input variants, sizes, and states
 */

export default function InputDemoScreen() {
  const [basicValue, setBasicValue] = useState("");
  const [emailValue, setEmailValue] = useState("");
  const [passwordValue, setPasswordValue] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [validationValue, setValidationValue] = useState("");
  const [isInvalid, setIsInvalid] = useState(false);

  const handleValidation = () => {
    const isValid = validationValue.length >= 3;
    setIsInvalid(!isValid);
    Alert.alert(
      isValid ? "Valid" : "Invalid",
      isValid ? "Input is valid!" : "Input must be at least 3 characters long"
    );
  };

  return (
    <ScrollView className="flex-1 bg-background-0">
      <View className="p-6 space-y-8">
        {/* Header */}
        <View>
          <Text className="text-3xl font-bold text-typography-900 mb-2">
            Input Components
          </Text>
          <Text className="text-lg text-typography-600">
            Explore different input styles, sizes, and validation states
          </Text>
        </View>

        {/* Basic Inputs */}
        <View>
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            Basic Inputs
          </Text>
          <View className="space-y-4">
            <View>
              <Text className="text-base font-medium text-typography-700 mb-2">
                Default Input
              </Text>
              <Input>
                <InputField
                  placeholder="Enter text here..."
                  value={basicValue}
                  onChangeText={setBasicValue}
                />
              </Input>
            </View>

            <View>
              <Text className="text-base font-medium text-typography-700 mb-2">
                Email Input
              </Text>
              <Input>
                <InputSlot className="pl-3">
                  <InputIcon as={MailIcon} />
                </InputSlot>
                <InputField
                  placeholder="Enter your email"
                  value={emailValue}
                  onChangeText={setEmailValue}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </Input>
            </View>

            <View>
              <Text className="text-base font-medium text-typography-700 mb-2">
                Password Input
              </Text>
              <Input>
                <InputField
                  placeholder="Enter password"
                  value={passwordValue}
                  onChangeText={setPasswordValue}
                  secureTextEntry={!showPassword}
                />
                <InputSlot
                  className="pr-3"
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <InputIcon as={showPassword ? EyeOffIcon : EyeIcon} />
                </InputSlot>
              </Input>
            </View>

            <View>
              <Text className="text-base font-medium text-typography-700 mb-2">
                Search Input
              </Text>
              <Input>
                <InputSlot className="pl-3">
                  <InputIcon as={SearchIcon} />
                </InputSlot>
                <InputField
                  placeholder="Search..."
                  value={searchValue}
                  onChangeText={setSearchValue}
                />
              </Input>
            </View>
          </View>
        </View>

        {/* Input Sizes */}
        <View>
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            Input Sizes
          </Text>
          <View className="space-y-3">
            <View>
              <Text className="text-sm text-typography-600 mb-1">
                Small (sm)
              </Text>
              <Input size="sm">
                <InputField placeholder="Small input" />
              </Input>
            </View>

            <View>
              <Text className="text-sm text-typography-600 mb-1">
                Medium (md) - Default
              </Text>
              <Input size="md">
                <InputField placeholder="Medium input" />
              </Input>
            </View>

            <View>
              <Text className="text-sm text-typography-600 mb-1">
                Large (lg)
              </Text>
              <Input size="lg">
                <InputField placeholder="Large input" />
              </Input>
            </View>

            <View>
              <Text className="text-sm text-typography-600 mb-1">
                Extra Large (xl)
              </Text>
              <Input size="xl">
                <InputField placeholder="Extra large input" />
              </Input>
            </View>
          </View>
        </View>

        {/* Input Variants */}
        <View>
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            Input Variants
          </Text>
          <View className="space-y-4">
            <View>
              <Text className="text-base font-medium text-typography-700 mb-2">
                Outlined (Default)
              </Text>
              <Input variant="outline">
                <InputField placeholder="Outlined input" />
              </Input>
            </View>

            <View>
              <Text className="text-base font-medium text-typography-700 mb-2">
                Underlined
              </Text>
              <Input variant="underlined">
                <InputField placeholder="Underlined input" />
              </Input>
            </View>

            <View>
              <Text className="text-base font-medium text-typography-700 mb-2">
                Rounded
              </Text>
              <Input variant="rounded">
                <InputField placeholder="Rounded input" />
              </Input>
            </View>
          </View>
        </View>

        {/* Input States */}
        <View>
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            Input States
          </Text>
          <View className="space-y-4">
            <View>
              <Text className="text-base font-medium text-typography-700 mb-2">
                Validation Example
              </Text>
              <Input isInvalid={isInvalid}>
                <InputSlot className="pl-3">
                  <InputIcon as={UserIcon} />
                </InputSlot>
                <InputField
                  placeholder="Enter at least 3 characters"
                  value={validationValue}
                  onChangeText={(text) => {
                    setValidationValue(text);
                    if (isInvalid && text.length >= 3) {
                      setIsInvalid(false);
                    }
                  }}
                />
              </Input>
              {isInvalid && (
                <Text className="text-sm text-error-600 mt-1">
                  Input must be at least 3 characters long
                </Text>
              )}
              <Button className="mt-2" size="sm" onPress={handleValidation}>
                <ButtonText>Validate</ButtonText>
              </Button>
            </View>

            <View>
              <Text className="text-base font-medium text-typography-700 mb-2">
                Disabled Input
              </Text>
              <Input isDisabled>
                <InputField placeholder="This input is disabled" />
              </Input>
            </View>

            <View>
              <Text className="text-base font-medium text-typography-700 mb-2">
                Read-only Input
              </Text>
              <Input isReadOnly>
                <InputField
                  value="This is read-only text"
                  placeholder="Read-only input"
                />
              </Input>
            </View>
          </View>
        </View>

        {/* Complex Example */}
        <View>
          <Text className="text-xl font-semibold text-typography-900 mb-4">
            Complex Example
          </Text>
          <View className="space-y-4">
            <View>
              <Text className="text-base font-medium text-typography-700 mb-2">
                Profile Form
              </Text>
              <Input className="mb-3">
                <InputSlot className="pl-3">
                  <InputIcon as={UserIcon} />
                </InputSlot>
                <InputField placeholder="Full Name" />
              </Input>

              <Input className="mb-3">
                <InputSlot className="pl-3">
                  <InputIcon as={MailIcon} />
                </InputSlot>
                <InputField
                  placeholder="Email Address"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </Input>

              <Input>
                <InputField
                  placeholder="Bio (optional)"
                  multiline
                  numberOfLines={3}
                  textAlignVertical="top"
                />
              </Input>
            </View>
          </View>
        </View>

        {/* Usage Notes */}
        <View className="mt-8 p-4 bg-green-50 rounded-xl border border-green-200">
          <Text className="text-lg font-semibold text-green-800 mb-2">
            📝 Usage Notes
          </Text>
          <Text className="text-green-700">
            • Use appropriate keyboard types for better UX{"\n"}• Provide clear
            placeholder text{"\n"}• Show validation feedback immediately{"\n"}•
            Use icons to indicate input purpose{"\n"}• Consider accessibility
            labels{"\n"}• Handle focus states appropriately
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
