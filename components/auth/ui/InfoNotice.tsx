import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from 'nativewind';
import { InfoNoticeProps } from '../types';

export const InfoNotice: React.FC<InfoNoticeProps> = ({
  message,
  icon = 'information-circle',
}) => {
  const { colorScheme } = useColorScheme();

  return (
    <View className="py-4 px-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl mb-3">
      <View className="flex-row items-center">
        <Ionicons
          name={icon as any}
          size={20}
          color={colorScheme === 'dark' ? '#6B7280' : '#9CA3AF'}
          style={{ marginRight: 8 }}
        />
        <Text className="text-gray-500 dark:text-gray-400 text-sm flex-1">
          {message}
        </Text>
      </View>
    </View>
  );
}; 