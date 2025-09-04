import React, { useState } from "react";
import { ScrollView, View, Text, Alert } from "react-native";
import { Button, ButtonText } from "@/components/ui/button";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { FormControl } from "@/components/ui/form-control";
import { UserIcon, MailIcon, PhoneIcon, LockIcon } from "lucide-react-native";

export default function FormsDemo() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      Alert.alert("Success", "Form submitted successfully!");
    }
  };

  const updateField = (field, value) => {
    setFormData({ ...formData, [field]: value });
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors({ ...errors, [field]: undefined });
    }
  };

  return (
    <ScrollView className="flex-1 bg-background-0">
      <View className="p-6">
        <Text className="text-3xl font-bold text-typography-900 mb-2">
          Form Components
        </Text>
        <Text className="text-lg text-typography-600 mb-6">
          Complete form examples with validation
        </Text>

        <View>
          {/* First Name */}
          <FormControl isInvalid={!!errors.firstName} className="mb-4">
            <Text className="text-base font-medium text-typography-700 mb-2">
              First Name *
            </Text>
            <Input isInvalid={!!errors.firstName}>
              <InputSlot className="pl-3">
                <InputIcon as={UserIcon} />
              </InputSlot>
              <InputField
                placeholder="Enter your first name"
                value={formData.firstName}
                onChangeText={(value) => updateField("firstName", value)}
              />
            </Input>
            {errors.firstName && (
              <Text className="text-sm text-error-600 mt-1">
                {errors.firstName}
              </Text>
            )}
          </FormControl>

          {/* Last Name */}
          <FormControl className="mb-4">
            <Text className="text-base font-medium text-typography-700 mb-2">
              Last Name
            </Text>
            <Input>
              <InputSlot className="pl-3">
                <InputIcon as={UserIcon} />
              </InputSlot>
              <InputField
                placeholder="Enter your last name"
                value={formData.lastName}
                onChangeText={(value) => updateField("lastName", value)}
              />
            </Input>
          </FormControl>

          {/* Email */}
          <FormControl isInvalid={!!errors.email} className="mb-4">
            <Text className="text-base font-medium text-typography-700 mb-2">
              Email Address *
            </Text>
            <Input isInvalid={!!errors.email}>
              <InputSlot className="pl-3">
                <InputIcon as={MailIcon} />
              </InputSlot>
              <InputField
                placeholder="Enter your email"
                value={formData.email}
                onChangeText={(value) => updateField("email", value)}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </Input>
            {errors.email && (
              <Text className="text-sm text-error-600 mt-1">
                {errors.email}
              </Text>
            )}
          </FormControl>

          {/* Phone */}
          <FormControl className="mb-4">
            <Text className="text-base font-medium text-typography-700 mb-2">
              Phone Number
            </Text>
            <Input>
              <InputSlot className="pl-3">
                <InputIcon as={PhoneIcon} />
              </InputSlot>
              <InputField
                placeholder="Enter your phone number"
                value={formData.phone}
                onChangeText={(value) => updateField("phone", value)}
                keyboardType="phone-pad"
              />
            </Input>
          </FormControl>

          {/* Password */}
          <FormControl isInvalid={!!errors.password} className="mb-4">
            <Text className="text-base font-medium text-typography-700 mb-2">
              Password *
            </Text>
            <Input isInvalid={!!errors.password}>
              <InputSlot className="pl-3">
                <InputIcon as={LockIcon} />
              </InputSlot>
              <InputField
                placeholder="Enter your password"
                value={formData.password}
                onChangeText={(value) => updateField("password", value)}
                secureTextEntry
              />
            </Input>
            {errors.password && (
              <Text className="text-sm text-error-600 mt-1">
                {errors.password}
              </Text>
            )}
          </FormControl>

          {/* Confirm Password */}
          <FormControl isInvalid={!!errors.confirmPassword}>
            <Text className="text-base font-medium text-typography-700 mb-2">
              Confirm Password *
            </Text>
            <Input isInvalid={!!errors.confirmPassword}>
              <InputSlot className="pl-3">
                <InputIcon as={LockIcon} />
              </InputSlot>
              <InputField
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChangeText={(value) => updateField("confirmPassword", value)}
                secureTextEntry
              />
            </Input>
            {errors.confirmPassword && (
              <Text className="text-sm text-error-600 mt-1">
                {errors.confirmPassword}
              </Text>
            )}
          </FormControl>

          {/* Submit Button */}
          <Button onPress={handleSubmit} className="mt-6">
            <ButtonText>Submit Form</ButtonText>
          </Button>
        </View>

        <View className="mt-8 p-4 bg-purple-50 rounded-xl border border-purple-200">
          <Text className="text-lg font-semibold text-purple-800 mb-2">
            📝 Form Best Practices
          </Text>
          <Text className="text-purple-700">
            • Validate inputs in real-time{"\n"}• Provide clear error messages
            {"\n"}• Use appropriate keyboard types{"\n"}• Mark required fields
            clearly{"\n"}• Group related fields together{"\n"}• Consider using
            react-hook-form for complex forms
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
