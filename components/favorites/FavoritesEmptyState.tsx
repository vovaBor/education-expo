import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export function FavoritesEmptyState() {
  return (
    <View className="flex-1 justify-center items-center px-5">
      <Ionicons name="heart-outline" size={64} color="#6b7280" />
      <Text className="text-xl font-bold text-gray-400 mt-4 mb-2">
        No Favorites Yet
      </Text>
      <Text className="text-gray-500 text-center">
        Start adding movies to your favorites list by tapping the heart icon
      </Text>
    </View>
  );
} 