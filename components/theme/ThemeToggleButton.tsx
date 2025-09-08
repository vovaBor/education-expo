import React, { useCallback } from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { ThemeToggleButtonProps } from "./types";
import { THEME_CONFIG } from "./constants";

export const ThemeToggleButton: React.FC<ThemeToggleButtonProps> = React.memo(({
  option,
  isSelected,
  onPress,
}) => {
  const handlePress = useCallback(() => {
    onPress(option.key);
  }, [onPress, option.key]);

  const buttonStyles = isSelected
    ? "bg-accent/10 border-2 border-accent"
    : "bg-background-light dark:bg-background-dark border-2 border-border-light dark:border-border-dark";

  const iconContainerStyles = isSelected 
    ? "bg-accent" 
    : "bg-border-light dark:bg-border-dark";

  const textStyles = isSelected
    ? "text-accent"
    : "text-text-primary-light dark:text-text-primary-dark";

  return (
    <Pressable
      onPress={handlePress}
      className={`flex-row items-center p-4 rounded-xl transition-all duration-200 ${buttonStyles}`}
      android_ripple={{ color: THEME_CONFIG.rippleColor }}
      style={({ pressed }) => ({
        opacity: pressed ? 0.8 : 1,
      })}
    >
      <View className={`p-3 rounded-full mr-4 ${iconContainerStyles}`}>
        <Ionicons
          name={option.icon as any}
          size={THEME_CONFIG.iconSize}
          color={isSelected ? "#FFFFFF" : "#AB8BFF"}
        />
      </View>

      <View className="flex-1">
        <Text className={`text-base font-semibold mb-1 ${textStyles}`}>
          {option.label}
        </Text>
        <Text className="text-text-secondary-light dark:text-text-secondary-dark text-sm">
          {option.description}
        </Text>
      </View>

      {isSelected && (
        <View className="w-6 h-6 rounded-full bg-accent items-center justify-center ml-2">
          <Ionicons name="checkmark" size={THEME_CONFIG.checkmarkSize} color="#FFFFFF" />
        </View>
      )}
    </Pressable>
  );
});

ThemeToggleButton.displayName = "ThemeToggleButton"; 