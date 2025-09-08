import React, { useCallback } from "react";
import { View, Text } from "react-native";
import { useTheme } from "@/contexts/ThemeContext";
import { ThemeToggleButton } from "./ThemeToggleButton";
import { THEME_OPTIONS } from "./constants";
import type { ThemeType } from "./types";

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();

  const handleThemeChange = useCallback(
    (newTheme: ThemeType) => {
      if (newTheme !== theme) {
        setTheme(newTheme);
      }
    },
    [theme, setTheme]
  );

  const currentThemeLabel = THEME_OPTIONS.find(option => option.key === theme)?.label ?? theme;

  return (
    <View className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6 mx-4 mb-6 shadow-sm">
      {/* Header */}
      <View className="mb-5">
        <Text className="text-text-primary-light dark:text-text-primary-dark text-xl font-bold mb-1">
          Appearance
        </Text>
        <Text className="text-text-secondary-light dark:text-text-secondary-dark text-sm">
          Choose your preferred theme
        </Text>
      </View>

      {/* Theme Options */}
      <View className="space-y-3 mb-5">
        {THEME_OPTIONS.map((option) => (
          <ThemeToggleButton
            key={option.key}
            option={option}
            isSelected={theme === option.key}
            onPress={handleThemeChange}
          />
        ))}
      </View>

      {/* Status */}
      <View className="pt-4 border-t border-border-light dark:border-border-dark">
        <Text className="text-text-secondary-light dark:text-text-secondary-dark text-sm text-center">
          Current theme: <Text className="font-medium text-accent">{currentThemeLabel}</Text>
        </Text>
      </View>
    </View>
  );
}; 