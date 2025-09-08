import React from "react";
import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { ThemeToggle } from "@/components";

const Profile = () => {
  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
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
                App Settings
              </Text>
            </View>
          </View>
        </View>

        {/* Theme Section */}
        <View className="mt-4">
          <ThemeToggle />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
