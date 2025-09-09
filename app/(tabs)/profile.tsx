import React, { useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { AuthSettings } from "@/components/auth/AuthSettings";
import { PinSetupModal } from "@/components/auth/PinSetupModal";
import { ThemeToggle } from "@/components";

const Profile = () => {
  const [pinSetupVisible, setPinSetupVisible] = useState(false);
  const [isChangingPin, setIsChangingPin] = useState(false);

  const handleEnablePin = () => {
    setIsChangingPin(false);
    setPinSetupVisible(true);
  };

  const handleChangePin = () => {
    setIsChangingPin(true);
    setPinSetupVisible(true);
  };

  const handlePinSetupComplete = () => {
    setPinSetupVisible(false);
    setIsChangingPin(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <StatusBar style="auto" />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 pt-6 pb-4">
          <View className="flex-row items-center mb-2">
            <View className="w-12 h-12 bg-accent rounded-full items-center justify-center mr-3">
              <Ionicons name="person" size={24} color="#FFFFFF" />
            </View>
            <View>
              <Text className="text-text-primary-light dark:text-text-primary-dark text-2xl font-bold">
                Profile
              </Text>
              <Text className="text-text-secondary-light dark:text-text-secondary-dark text-sm">
                App settings and preferences
              </Text>
            </View>
          </View>
        </View>

        {/* Authentication Settings */}
        <View className="mt-4">
          <AuthSettings
            onPinSetup={handleEnablePin}
            onPinChange={handleChangePin}
          />
        </View>

        {/* Theme Settings */}
        <View className="mt-4">
          <ThemeToggle />
        </View>

        {/* Additional Information */}
        <View className="mt-8 px-4">
          <View className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg">
            <Text className="text-text-secondary-light dark:text-text-secondary-dark text-xs leading-5">
              ℹ️ Security settings help protect your data. PIN code and
              biometric authentication provide an additional layer of protection
              when accessing the app. PIN will be requested on each app restart.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* PIN Setup Modal */}
      <PinSetupModal
        visible={pinSetupVisible}
        isChanging={isChangingPin}
        onClose={handlePinSetupComplete}
      />
    </SafeAreaView>
  );
};

export default Profile;
