import React, { useState } from "react";
import { ScrollView, View, Text } from "react-native";
import { Button, ButtonText } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogCloseButton,
  AlertDialogFooter,
  AlertDialogBody,
} from "@/components/ui/alert-dialog";

export default function AlertsDemo() {
  const [showBasicAlert, setShowBasicAlert] = useState(false);
  const [showConfirmAlert, setShowConfirmAlert] = useState(false);
  const [showDestructiveAlert, setShowDestructiveAlert] = useState(false);

  const handleBasicOK = () => {
    console.log("Basic Alert - OK Pressed");
    setShowBasicAlert(false);
  };

  const handleConfirmOK = () => {
    console.log("Confirm Alert - Confirmed");
    setShowConfirmAlert(false);
  };

  const handleDelete = () => {
    console.log("Destructive Alert - Deleted");
    setShowDestructiveAlert(false);
  };

  return (
    <ScrollView className="flex-1 bg-background-0">
      <View className="p-6">
        <Text className="text-3xl font-bold text-typography-900 mb-2">
          Alert Dialogs
        </Text>
        <Text className="text-lg text-typography-600 mb-6">
          Gluestack AlertDialog components for rich user interactions
        </Text>

        <View>
          <Button onPress={() => setShowBasicAlert(true)} className="mb-4">
            <ButtonText>Show Basic Alert</ButtonText>
          </Button>

          <Button
            action="secondary"
            onPress={() => setShowConfirmAlert(true)}
            className="mb-4"
          >
            <ButtonText>Show Confirmation Dialog</ButtonText>
          </Button>

          <Button
            action="negative"
            onPress={() => setShowDestructiveAlert(true)}
          >
            <ButtonText>Show Destructive Alert</ButtonText>
          </Button>
        </View>

        <View className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-200">
          <Text className="text-lg font-semibold text-blue-800 mb-2">
            💡 Alert Best Practices
          </Text>
          <Text className="text-blue-700">
            • Keep alert messages concise and clear{"\n"}• Use appropriate
            button styles (destructive for dangerous actions){"\n"}• Provide
            clear action options{"\n"}• Use Gluestack AlertDialog for custom
            styling
          </Text>
        </View>

        {/* Basic Alert Dialog */}
        <AlertDialog
          isOpen={showBasicAlert}
          onClose={() => setShowBasicAlert(false)}
        >
          <AlertDialogBackdrop />
          <AlertDialogContent>
            <AlertDialogHeader>
              <Text className="text-lg font-semibold text-typography-900">
                Alert Title
              </Text>
              <AlertDialogCloseButton onPress={() => setShowBasicAlert(false)}>
                <Text className="text-typography-500">✕</Text>
              </AlertDialogCloseButton>
            </AlertDialogHeader>
            <AlertDialogBody>
              <Text className="text-typography-700">
                This is a basic alert message using Gluestack AlertDialog
                component.
              </Text>
            </AlertDialogBody>
            <AlertDialogFooter>
              <Button
                variant="outline"
                action="secondary"
                onPress={() => setShowBasicAlert(false)}
                className="mr-3"
              >
                <ButtonText>Cancel</ButtonText>
              </Button>
              <Button action="primary" onPress={handleBasicOK}>
                <ButtonText>OK</ButtonText>
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Confirmation Alert Dialog */}
        <AlertDialog
          isOpen={showConfirmAlert}
          onClose={() => setShowConfirmAlert(false)}
        >
          <AlertDialogBackdrop />
          <AlertDialogContent>
            <AlertDialogHeader>
              <Text className="text-lg font-semibold text-typography-900">
                Confirm Action
              </Text>
              <AlertDialogCloseButton
                onPress={() => setShowConfirmAlert(false)}
              >
                <Text className="text-typography-500">✕</Text>
              </AlertDialogCloseButton>
            </AlertDialogHeader>
            <AlertDialogBody>
              <Text className="text-typography-700">
                Are you sure you want to proceed with this action? This will
                continue with the selected operation.
              </Text>
            </AlertDialogBody>
            <AlertDialogFooter>
              <Button
                variant="outline"
                action="secondary"
                onPress={() => setShowConfirmAlert(false)}
                className="mr-3"
              >
                <ButtonText>Cancel</ButtonText>
              </Button>
              <Button action="primary" onPress={handleConfirmOK}>
                <ButtonText>Confirm</ButtonText>
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Destructive Alert Dialog */}
        <AlertDialog
          isOpen={showDestructiveAlert}
          onClose={() => setShowDestructiveAlert(false)}
        >
          <AlertDialogBackdrop />
          <AlertDialogContent>
            <AlertDialogHeader>
              <Text className="text-lg font-semibold text-error-900">
                ⚠️ Delete Item
              </Text>
              <AlertDialogCloseButton
                onPress={() => setShowDestructiveAlert(false)}
              >
                <Text className="text-typography-500">✕</Text>
              </AlertDialogCloseButton>
            </AlertDialogHeader>
            <AlertDialogBody>
              <Text className="text-typography-700">
                This action cannot be undone. Are you sure you want to
                permanently delete this item?
              </Text>
            </AlertDialogBody>
            <AlertDialogFooter>
              <Button
                variant="outline"
                action="secondary"
                onPress={() => setShowDestructiveAlert(false)}
                className="mr-3"
              >
                <ButtonText>Cancel</ButtonText>
              </Button>
              <Button action="negative" onPress={handleDelete}>
                <ButtonText>Delete</ButtonText>
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </View>
    </ScrollView>
  );
}
