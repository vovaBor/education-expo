import React from 'react';
import { View, Text } from 'react-native';

interface SettingsHeaderProps {
  title: string;
  description: string;
}

export const SettingsHeader: React.FC<SettingsHeaderProps> = ({
  title,
  description,
}) => {
  return (
    <View className="mb-6">
      <Text className="text-gray-900 dark:text-white text-lg font-semibold mb-2">
        {title}
      </Text>
      <Text className="text-gray-500 dark:text-gray-400 text-sm mb-6">
        {description}
      </Text>
    </View>
  );
}; 