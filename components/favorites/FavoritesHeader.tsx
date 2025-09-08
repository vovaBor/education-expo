import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

interface FavoritesHeaderProps {
  favoritesCount: number;
  onClearAll: () => void;
}

export function FavoritesHeader({
  favoritesCount,
  onClearAll,
}: FavoritesHeaderProps) {
  return (
    <View className="pb-4">
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">
          My Favorites
        </Text>
        {favoritesCount > 0 && (
          <TouchableOpacity
            onPress={onClearAll}
            className="bg-red-600 px-3 py-2 rounded-lg"
          >
            <Text className="text-white text-sm">Clear All</Text>
          </TouchableOpacity>
        )}
      </View>

      <View className="bg-gray-800 rounded-lg p-3 mb-4">
        <Text className="text-gray-300 text-sm">
          {favoritesCount} movie{favoritesCount !== 1 ? "s" : ""} in favorites
        </Text>
      </View>
    </View>
  );
}
